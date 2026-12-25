import type { BackendPresetId, PresetId, Theme, Values } from './types'

export interface ThemeTokenMeta {
  key: string
  label: string
  group: 'core' | 'detail'
}

export interface PalettePreset {
  id: PresetId
  backendPreset: BackendPresetId
  name: string
  tagline: string
  scheme: 'dark' | 'light'
  tokens: Record<string, string>
}

export const THEME_TOKENS: ThemeTokenMeta[] = [
  { key: 'bg', label: 'Base', group: 'core' },
  { key: 'surface', label: 'Surface', group: 'core' },
  { key: 'fg', label: 'Text', group: 'core' },
  { key: 'accent', label: 'Accent', group: 'core' },
  { key: 'bg-elevated', label: 'Panel', group: 'detail' },
  { key: 'surface-hover', label: 'Surface Hover', group: 'detail' },
  { key: 'border', label: 'Hairline', group: 'detail' },
  { key: 'border-strong', label: 'Strong Border', group: 'detail' },
  { key: 'fg-muted', label: 'Muted Text', group: 'detail' },
  { key: 'fg-subtle', label: 'Subtle Text', group: 'detail' },
  { key: 'accent-fg', label: 'Accent Text', group: 'detail' },
  { key: 'ok', label: 'Ready / OK', group: 'detail' },
  { key: 'warn', label: 'Caution', group: 'detail' },
  { key: 'danger', label: 'Error', group: 'detail' },
]

export const CORE_TOKEN_KEYS = ['bg', 'surface', 'fg', 'accent'] as const

export const PALETTE_PRESETS: PalettePreset[] = [
  {
    id: 'ink', backendPreset: 'black-white', name: 'Black & White', tagline: 'Clean high contrast', scheme: 'dark',
    tokens: { bg: '#000000', 'bg-elevated': '#090909', surface: '#121212', 'surface-hover': '#202020', border: '#303030', 'border-strong': '#555555', fg: '#ffffff', 'fg-muted': '#c5c5c5', 'fg-subtle': '#858585', accent: '#ffffff', 'accent-fg': '#000000', ok: '#ffffff', warn: '#d4d4d4', danger: '#ffffff' },
  },
  {
    id: 'zaivi-blue', backendPreset: 'ember', name: 'ZaiVI Blue', tagline: 'Bright blue and ink', scheme: 'dark',
    tokens: { bg: '#071725', 'bg-elevated': '#0c2235', surface: '#102b42', 'surface-hover': '#173952', border: '#1c3b54', 'border-strong': '#2d526e', fg: '#f2f8fc', 'fg-muted': '#b0c5d5', 'fg-subtle': '#829caf', accent: '#38bdf8', 'accent-fg': '#03131d', ok: '#4ade80', warn: '#f1d477', danger: '#f87171' },
  },
  {
    id: 'blue-white', backendPreset: 'paper', name: 'Blue & White', tagline: 'Bright surfaces and blue', scheme: 'light',
    tokens: { bg: '#f4f8fc', 'bg-elevated': '#ffffff', surface: '#e8f0f8', 'surface-hover': '#dce8f4', border: '#c8d8e8', 'border-strong': '#82a9d0', fg: '#10253a', 'fg-muted': '#45627c', 'fg-subtle': '#6e879e', accent: '#1677d2', 'accent-fg': '#ffffff', ok: '#287a4b', warn: '#8b6714', danger: '#b43845' },
  },
  {
    id: 'forest-gold', backendPreset: 'obsidian', name: 'Green, Black & Gold', tagline: 'Forest green with gold', scheme: 'dark',
    tokens: { bg: '#07110d', 'bg-elevated': '#0d1c14', surface: '#14271b', 'surface-hover': '#1d3526', border: '#274331', 'border-strong': '#42644a', fg: '#f4f5e9', 'fg-muted': '#b8c4ae', 'fg-subtle': '#84947e', accent: '#d9b44a', 'accent-fg': '#171307', ok: '#71c78a', warn: '#e2c45b', danger: '#df7474' },
  },
  {
    id: 'custom', backendPreset: 'custom', name: 'Custom', tagline: 'Choose your own colors', scheme: 'dark',
    tokens: { bg: '#0d1117', 'bg-elevated': '#151d27', surface: '#1c2632', 'surface-hover': '#263545', border: '#2b3b4d', 'border-strong': '#49617b', fg: '#f1f5f9', 'fg-muted': '#b5c0cc', 'fg-subtle': '#8291a1', accent: '#7c9cff', 'accent-fg': '#10172b', ok: '#65d49a', warn: '#e7c46a', danger: '#ed7373' },
  },
]

const RETIRED_PRESETS: PalettePreset[] = [
  {
    id: 'zaivi-blue', backendPreset: 'ember', name: 'ZaiVI Blue', tagline: 'Bright blue and ink', scheme: 'dark',
    tokens: {
      bg: '#071725', 'bg-elevated': '#0c2235', surface: '#102b42', 'surface-hover': '#173952',
      border: '#1c3b54', 'border-strong': '#2d526e', fg: '#f2f8fc', 'fg-muted': '#b0c5d5',
      'fg-subtle': '#829caf', accent: '#38bdf8', 'accent-fg': '#03131d', ok: '#4ade80',
      warn: '#f1d477', danger: '#f87171',
    },
  },
  {
    id: 'ember',
    backendPreset: 'ember',
    name: 'ZaiVI Blue',
    tagline: 'Bright blue and ink',
    scheme: 'dark',
    tokens: {
      bg: '#071725',
      'bg-elevated': '#0c2235',
      surface: '#102b42',
      'surface-hover': '#173952',
      border: '#1c3b54',
      'border-strong': '#2d526e',
      fg: '#f2f8fc',
      'fg-muted': '#b0c5d5',
      'fg-subtle': '#829caf',
      accent: '#38bdf8',
      'accent-fg': '#03131d',
      ok: '#4ade80',
      warn: '#f1d477',
      danger: '#f87171',
    },
  },
  {
    id: 'obsidian',
    backendPreset: 'obsidian',
    name: 'Obsidian',
    tagline: 'Deep matte black',
    scheme: 'dark',
    tokens: {
      bg: '#0c0c0c',
      'bg-elevated': '#121212',
      surface: '#181818',
      'surface-hover': '#222222',
      border: '#262626',
      'border-strong': '#3e3e3e',
      fg: '#f2f2f2',
      'fg-muted': '#a3a3a3',
      'fg-subtle': '#6e6e6e',
      accent: '#f5f5f5',
      'accent-fg': '#0c0c0c',
      ok: '#7fa68a',
      warn: '#bfa06c',
      danger: '#bf7575',
    },
  },
  {
    id: 'paper',
    backendPreset: 'paper',
    name: 'Paper',
    tagline: 'Warm editorial white',
    scheme: 'light',
    tokens: {
      bg: '#f7f6f3',
      'bg-elevated': '#fdfdfc',
      surface: '#efede8',
      'surface-hover': '#e5e2db',
      border: '#dedbd4',
      'border-strong': '#b5b0a6',
      fg: '#141413',
      'fg-muted': '#52504c',
      'fg-subtle': '#827f78',
      accent: '#141413',
      'accent-fg': '#fdfdfc',
      ok: '#3f6b4b',
      warn: '#7e5b20',
      danger: '#943d3d',
    },
  },
  {
    id: 'vice',
    backendPreset: 'vice',
    name: 'Vice',
    tagline: 'Midnight plum & sunset pink',
    scheme: 'dark',
    tokens: {
      bg: '#0b0714',
      'bg-elevated': '#140d21',
      surface: '#1d132e',
      'surface-hover': '#291c40',
      border: '#32224c',
      'border-strong': '#5a3880',
      fg: '#fff6fb',
      'fg-muted': '#c4b1d8',
      'fg-subtle': '#8771a1',
      accent: '#ff4d8d',
      'accent-fg': '#160510',
      ok: '#2ee6c5',
      warn: '#ffb454',
      danger: '#ff5c6c',
    },
  },
  {
    id: 'ocean',
    backendPreset: 'ocean',
    name: 'Ocean',
    tagline: 'Deep navy & neon aqua',
    scheme: 'dark',
    tokens: {
      bg: '#06111a',
      'bg-elevated': '#0b1b29',
      surface: '#112638',
      'surface-hover': '#19354d',
      border: '#1f3f59',
      'border-strong': '#32688f',
      fg: '#eef9ff',
      'fg-muted': '#9dc3d8',
      'fg-subtle': '#6289a1',
      accent: '#18e0d0',
      'accent-fg': '#04151a',
      ok: '#3ef0a8',
      warn: '#ffc266',
      danger: '#ff667a',
    },
  },
  {
    id: 'leonida',
    backendPreset: 'leonida',
    name: 'Leonida',
    tagline: 'Tropical dusk & amber gold',
    scheme: 'dark',
    tokens: {
      bg: '#120a0d',
      'bg-elevated': '#1c1015',
      surface: '#28171e',
      'surface-hover': '#362029',
      border: '#472a36',
      'border-strong': '#754356',
      fg: '#fff5ee',
      'fg-muted': '#d1aeb9',
      'fg-subtle': '#966e7b',
      accent: '#ff9442',
      'accent-fg': '#1a0a04',
      ok: '#34e0b8',
      warn: '#ffd166',
      danger: '#ff4f79',
    },
  },
]

// Preserve saved palettes and their overrides without offering them in either picker.
const LEGACY_PRESETS: PalettePreset[] = [
  {
    id: 'zinc',
    backendPreset: 'zinc',
    name: 'Zinc',
    tagline: 'Cool neutral dark',
    scheme: 'dark',
    tokens: {
      bg: '#18181b',
      'bg-elevated': '#1f1f23',
      surface: '#27272c',
      'surface-hover': '#313138',
      border: '#32323a',
      'border-strong': '#4d4d59',
      fg: '#f4f4f6',
      'fg-muted': '#a1a1aa',
      'fg-subtle': '#71717a',
      accent: '#f4f4f6',
      'accent-fg': '#18181b',
      ok: '#7ea68d',
      warn: '#c2a46e',
      danger: '#c67d81',
    },
  },
  {
    id: 'chalk',
    backendPreset: 'chalk',
    name: 'Chalk',
    tagline: 'Crisp studio gray',
    scheme: 'light',
    tokens: {
      bg: '#e6e6e4',
      'bg-elevated': '#f0f0ee',
      surface: '#dcdcd9',
      'surface-hover': '#d0d0cc',
      border: '#c4c4c0',
      'border-strong': '#92928d',
      fg: '#171717',
      'fg-muted': '#4a4a48',
      'fg-subtle': '#72726f',
      accent: '#1a1a1a',
      'accent-fg': '#f5f5f3',
      ok: '#386144',
      warn: '#755318',
      danger: '#8c3838',
    },
  },
  {
    id: 'ink',
    backendPreset: 'obsidian',
    name: 'Ink',
    tagline: 'Pure high-contrast B&W',
    scheme: 'dark',
    tokens: {
      bg: '#000000',
      'bg-elevated': '#080808',
      surface: '#111111',
      'surface-hover': '#1d1d1d',
      border: '#2c2c2c',
      'border-strong': '#686868',
      fg: '#ffffff',
      'fg-muted': '#c2c2c2',
      'fg-subtle': '#808080',
      accent: '#ffffff',
      'accent-fg': '#000000',
      ok: '#ffffff',
      warn: '#b8b8b8',
      danger: '#ffffff',
    },
  },
]

const ALL_PRESETS = [...PALETTE_PRESETS, ...RETIRED_PRESETS, ...LEGACY_PRESETS]
const HEX_RE = /^#[\da-f]{6}$/i

export function isValidHex(value: string): boolean {
  return HEX_RE.test(value.trim())
}

export function normalizeHex(value: string): string {
  return value.trim().toLowerCase()
}

export function getPreset(id: PresetId): PalettePreset {
  return ALL_PRESETS.find(preset => preset.id === id) ?? PALETTE_PRESETS[0]
}

const INK_PRESET = getPreset('ink')

function matchesPresetColors(colors: Values, preset: PalettePreset): boolean {
  return THEME_TOKENS.every(({ key }) => {
    const actual = colors[key]
    return typeof actual === 'string' && actual.toLowerCase() === preset.tokens[key].toLowerCase()
  })
}

export function detectActivePreset(theme: Theme): PresetId {
  if (theme.preset === 'custom') return 'custom'
  const exact = PALETTE_PRESETS.find(preset => matchesPresetColors(theme.colors, preset))
  if (exact) return exact.id
  if (theme.preset === 'obsidian' && matchesPresetColors(theme.colors, INK_PRESET)) return 'ink'
  const found = ALL_PRESETS.find(preset => preset.backendPreset === theme.preset)
  return found?.id ?? 'zaivi-blue'
}

export function hasCustomTokenOverrides(theme: Theme): boolean {
  const active = detectActivePreset(theme)
  if (active === 'custom') return false
  const preset = getPreset(active)
  return THEME_TOKENS.some(({ key }) => {
    const value = theme.colors[key]
    return typeof value === 'string' && value.toLowerCase() !== preset.tokens[key].toLowerCase()
  })
}

export function buildThemeForPreset(id: PresetId): Theme {
  const preset = getPreset(id)
  const presetName = id === 'zaivi-blue' ? 'zaivi-blue' : preset.backendPreset
  return { preset: presetName, colors: { ...preset.tokens } }
}

export function resolveEffectiveTokens(theme: Theme): Record<string, string> {
  const active = detectActivePreset(theme)
  const base = getPreset(active).tokens
  const resolved: Record<string, string> = { ...base }
  for (const { key } of THEME_TOKENS) {
    const override = theme.colors[key]
    if (override && isValidHex(override)) {
      resolved[key] = normalizeHex(override)
    }
  }
  return resolved
}

export function contrastInkForHex(hex: string): string {
  const clean = hex.replace('#', '')
  const r = Number.parseInt(clean.slice(0, 2), 16)
  const g = Number.parseInt(clean.slice(2, 4), 16)
  const b = Number.parseInt(clean.slice(4, 6), 16)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance > 0.54 ? '#0c0c0c' : '#ffffff'
}

export function applyThemeToDocument(theme: Theme): void {
  const root = document.documentElement
  const active = detectActivePreset(theme)
  root.dataset.theme = active
  const resolved = resolveEffectiveTokens(theme)
  for (const { key } of THEME_TOKENS) {
    const custom = theme.colors[key]
    if (custom && isValidHex(custom)) {
      root.style.setProperty('--' + key, normalizeHex(custom))
    } else if (active === 'ink') {
      root.style.setProperty('--' + key, resolved[key])
    } else {
      root.style.removeProperty('--' + key)
    }
  }
}

export function formatCssTokensSnippet(theme: Theme): string {
  const active = getPreset(detectActivePreset(theme))
  const resolved = resolveEffectiveTokens(theme)
  const lines = THEME_TOKENS.map(({ key }) => `  --${key}: ${resolved[key]};`)
  return `/* ZaiVI Launcher — ${active.name} Palette */\n:root {\n  color-scheme: ${active.scheme};\n${lines.join('\n')}\n}\n`
}
