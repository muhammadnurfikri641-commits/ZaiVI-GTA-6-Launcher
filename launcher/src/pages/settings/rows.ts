import { experimentalOverrides } from '../../graphics-presets'
import { renderPins } from '../../runner-settings'
import { advancedGroup, advancedGroups, controllerGroups, gameTabPathKeys, hdrSliderFields, icons, padActionOf, remapFieldsOf } from '../../controls'
import { renderSubviewLink } from './links'
import { groups } from './sections'
import { settingValue, unlockerRelevant } from '../../render'
import { LAUNCHER_LANGUAGES, t } from '../../i18n'
import {
  PALETTE_PRESETS, detectActivePreset, getPreset, hasCustomTokenOverrides, resolveEffectiveTokens,
} from '../../palette'
import { isNvidiaGpu, renderFieldByKey, renderLaunchFieldRow, renderPathSettingRow, tx } from '../../render'
import { displayVersion } from '../../version'
import { renderUiScaleControl } from '../../scale'
import { state } from '../../state'
import { esc } from '../../ui'
import { renderKeybindsTab } from '../keybinds'
import { renderRemapNote, renderRemapRow } from '../remap'
import { renderLauncherRows } from '../settings-launcher-rows'
import { renderPresetRow, consoleField, renderConsoleProfileControl } from './presets'
import type { Section } from './sections'

const linuxEnvironmentPresets = [
  { key: 'MANGOHUD', value: '1', label: 'MangoHud', detail: 'Show MangoHud while the game runs.' },
  { key: 'PROTON_ENABLE_WAYLAND', value: '1', label: 'Proton Wayland', detail: 'Try Proton’s native Wayland driver when this Proton build supports it.' },
  { key: 'PROTON_LOG', value: '1', label: 'Proton logging', detail: 'Write a Proton log for troubleshooting; turn it off after collecting logs.' },
  { key: 'RADV_PERFTEST', value: 'gpl', label: 'RADV GPL (AMD)', detail: 'Mesa RADV only. Try GPL pipeline support on AMD; leave unset on NVIDIA.' },
]

function renderEnvironmentSection(): string {
  const entries = Object.entries(state.config.environmentVariables ?? {})
  const gameMode = state.config.linux?.gameMode ?? false
  const editor = `<div class="environment-editor"><div class="environment-intro"><h2>${tx('Environment variables')}</h2><p>${tx('Add launch-time variables such as MANGOHUD=1 or PROTON_ENABLE_WAYLAND=1. They apply to the game and shader preparation.')}</p></div><div class="environment-list">${entries.map(([key, value], index) => `<div class="environment-entry"><label><span>${tx('Name')}</span><input class="input" data-env-index="${index}" data-env-part="key" value="${esc(key)}" spellcheck="false" placeholder="MANGOHUD"></label><label><span>${tx('Value')}</span><input class="input" data-env-index="${index}" data-env-part="value" value="${esc(value)}" spellcheck="false" placeholder="1"></label><button type="button" class="btn sm danger" data-env-remove="${index}">${tx('Remove')}</button></div>`).join('')}</div><button type="button" class="btn" data-env-add>+ ${tx('Add variable')}</button></div>`
  const presets = state.config.linux ? `<section class="environment-card"><div><h2>${tx('Linux and CachyOS')}</h2><p>${tx('Optional Proton and Linux integrations. Each preset only adds its environment variable; remove it any time below.')}</p></div><div class="environment-presets">${linuxEnvironmentPresets.map(({ key, value, label, detail }) => `<article class="environment-preset"><div><strong>${tx(label)}</strong><p>${tx(detail)}</p><code>${key}=${value}</code></div><button type="button" class="btn sm" data-env-preset-key="${key}" data-env-preset-value="${value}">${tx('Add')}</button></article>`).join('')}</div><label class="environment-gamemode"><input type="checkbox" data-game-mode ${gameMode ? 'checked' : ''}><span><strong>${tx('Use GameMode for game launches')}</strong><small>${tx('Runs the game through gamemoderun. Requires the GameMode package; shader preparation is not wrapped.')}</small></span></label></section>` : ''
  const community = `<section class="environment-card environment-community"><div><h2>${tx('ZaiVI community')}</h2><p>${tx('Join the community for help and updates.')}</p></div><button type="button" class="btn" data-action="open-link" data-link="discord">${tx('Open Discord')}</button></section>`
  return `${editor}${presets}${community}`
}

function renderAppearanceSection(): string {
  const active = detectActivePreset(state.config.theme)
  const custom = hasCustomTokenOverrides(state.config.theme)
  const preset = getPreset(active)
  const resolved = resolveEffectiveTokens(state.config.theme)
  const chips = PALETTE_PRESETS.map(p => {
    const pressed = p.id === active && !custom
    return `<button type="button" class="theme-chip" data-preset="${p.id}" aria-pressed="${pressed}" title="${tx(p.name)} · ${tx(p.tagline)}">
      <span class="theme-chip-dots" aria-hidden="true">
        <span style="background:${p.tokens.bg}"></span>
        <span style="background:${p.tokens.surface}"></span>
        <span style="background:${p.tokens.accent}"></span>
      </span>
      <span class="theme-chip-name">${tx(p.name)}</span>
    </button>`
  }).join('')

  const currentLang = state.config.language
  const langSelectHtml = `
    <div class="select-wrap">
      <select id="launcher-language" class="select-native" data-launcher-language="1">
        ${LAUNCHER_LANGUAGES.map(([code, label]) => `<option value="${esc(code)}"${currentLang === code ? ' selected' : ''}>${esc(code === 'auto' ? t(label) : label)}</option>`).join('')}
      </select>
      <span class="select-chevron">${icons.chevron}</span>
    </div>`

  return `
    <div class="adv-section">
      <h3 class="adv-section-title">${esc(t('Appearance'))}</h3>
      <div class="flat-rows">
        <div class="setting-row" data-row-key="language">
          <div class="setting-info">
            <div class="setting-label-row">
              <label class="setting-label" for="launcher-language">${esc(t('Launcher Language'))}</label>
            </div>
          </div>
          <div class="setting-control-cell wide">${langSelectHtml}</div>
        </div>
        <div class="setting-row" data-row-key="uiScale">
          <div class="setting-info">
            <div class="setting-label-row">
              <span class="setting-label">${esc(t('Interface size'))}</span>
            </div>
          </div>
          <div class="setting-control-cell">${renderUiScaleControl()}</div>
        </div>
        <div class="setting-row" data-row-key="theme">
          <div class="setting-info">
            <div class="setting-label-row">
              <span class="setting-label">${esc(t('Color Theme'))}</span>
            </div>
          </div>
          <div class="setting-control-cell">
            <div class="theme-presets-inline" role="group" aria-label="${tx('Color Theme')}">${chips}</div>
          </div>
        </div>
        <div class="setting-row" data-row-key="palette">
          <div class="setting-info">
            <div class="setting-label-row">
              <span class="setting-label">${esc(t('Palette Studio'))}</span>
            </div>
          </div>
          <div class="setting-control-cell">
            <button type="button" class="palette-trigger" id="palette-trigger"
              data-action="open-palette" aria-haspopup="dialog" aria-expanded="${state.paletteOpen}" aria-controls="palette-drawer">
              <span class="swatch-trio" id="palette-trigger-swatches" aria-hidden="true">
                ${[resolved.bg, resolved.surface, resolved.accent].map(c => `<span class="swatch-dot" style="background:${c}"></span>`).join('')}
              </span>
              <span id="palette-trigger-name">${esc(custom ? t('{0} (Custom)', t(preset.name)) : t(preset.name))}</span>
            </button>
          </div>
        </div>
      </div>
    </div>`
}

function fields(keys: string[], filtering = false): string {
  return `<div class="flat-rows">${keys.map(key => {
    if (key === 'rain_fix' && settingValue(key) === 'default') return ''
    // The launcher never sets the light details for a Linux runner.
    if (key === 'gpuCrashAuto' && state.boot?.platform?.profile === false) return ''
    if (!filtering) {
      if (hdrSliderFields.includes(key) && settingValue('hdr') !== 'on') return ''
      if (key === 'panel_scale' && ['default', 'off'].includes(settingValue('perf_overlay'))) return ''
      if (key === 'useMfgUnlocker' && !unlockerRelevant()) return ''
    }
    if (key.startsWith('pad:')) {
      const action = padActionOf(key)
      return action && state.definitions.has(remapFieldsOf(action.set ?? 'foot')[0]) ? renderRemapRow(key) : ''
    }
    switch (key) {
      case 'preset': return renderPresetRow()
      case 'console': return renderLaunchFieldRow(consoleField, renderConsoleProfileControl())
      case 'experimental': return renderSubviewLink('experimental')
      case 'buttons': return renderSubviewLink('buttons')
      case 'shaderReplace': return renderPathSettingRow('shaderReplace')
      case 'driverProfile': return state.boot?.platform?.profile !== false && isNvidiaGpu() ? `<div class="setting-row" data-row-key="driverProfile">
        <div class="setting-info">
          <div class="setting-label-row">
            <span class="setting-label">${tx('NVIDIA Driver Shader Profile')}</span>
          </div>
          <p class="setting-desc">${tx('Changes NVIDIA driver settings. May ask for administrator approval.')}</p>
        </div>
        <div class="setting-control-cell">
          <button type="button" class="btn sm" data-process="profile">${icons.spark}<span>${tx('Apply NV Profile')}</span></button>
        </div>
      </div>` : ''
      default: return renderFieldByKey(key)
    }
  }).join('')}</div>`
}

function group(label: string, contents: string): string {
  return `<div class="adv-section"><h3 class="adv-section-title">${tx(label)}</h3>${contents}</div>`
}

export function renderSection(section: Section, filtering: boolean): string {
  switch (section.id) {
    case 'controls':
      return renderKeybindsTab(false) + groups.controls!.slice(3).map(([label, keys]) => group(label, fields(keys, filtering))).join('')
    case 'keybinds':
      return renderKeybindsTab()
    case 'buttons':
      return controllerGroups.map(({ label, keys, note }, at) =>
        group(label, (at === 0 && !filtering ? renderRemapNote() : '') +
          (note && !filtering ? `<div class="remap-note"><p class="setting-desc">${tx(note)}</p></div>` : '') +
          fields(keys, filtering))).join('')
    case 'launcher':
      return renderAppearanceSection() +
        group('Behavior', fields(['autoMinimize', 'autoRuntimes']) + renderLauncherRows() + renderSubviewLink('version')) +
        group('Folders', gameTabPathKeys.map(renderPathSettingRow).join('')) +
        (state.boot?.platform?.runnerChoices.length ? renderPins() : '')
    case 'environment': {
      return renderEnvironmentSection()
    }
    case 'version':
      return filtering ? '' : `<div class="version-view">
        <h2>${tx('Installed v{0}', displayVersion(state.boot.appVersion))}</h2>
        ${state.boot.platform?.updateMode === 'manual'
          ? `<button class="btn" data-action="open-link" data-link="releases">${icons.download}${tx('Open releases')}</button>`
          : `<button class="btn" data-action="check-update">${icons.refresh}${tx('Check for updates')}</button>
            <button class="btn" data-action="previous-versions">${icons.revert}${tx('Other versions')}</button>`}
      </div>`
    case 'experimental': {
      const count = experimentalOverrides().length
      return `<div class="experimental-warning" role="note">
          <strong>${tx('Untested engine settings')}</strong>
          ${tx('Untested on PC. May cause rendering errors.')}
          ${count ? `<span>${tx('{0} experimental overrides active', count)}</span>
            <button type="button" class="btn sm" data-action="reset-experimental">${tx('Reset')}</button>` : ''}
        </div>` + advancedGroups.map(label => {
          const keys = section.keys.filter(key => advancedGroup(state.definitions.get(key)!) === label)
          return keys.length ? group(label, fields(keys)) : ''
        }).join('')
    }
    case 'graphics':
      // Presets sit above the list. Search still finds them as a row.
      if (!filtering) return fields(['console']) +
        groups.graphics!.slice(1).map(([label, keys]) => group(label, fields(keys))).join('')
    // falls through
    default:
      return groups[section.id]!.map(([label, keys]) => group(label, fields(keys, filtering))).join('')
  }
}
