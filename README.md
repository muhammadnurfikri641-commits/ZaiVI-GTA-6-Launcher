# ZaiVI

ZaiVI is an experimental Linux launcher for running a compatible Windows game runtime through Proton. The launcher provides game setup, runner selection, shader preparation, environment options, and CachyOS-focused Linux settings.

## Build on Linux

Use x86-64 Linux with the Rust toolchain pinned in `rust-toolchain.toml`, Node.js 24, pnpm, and the GTK/WebKit development packages required by Tauri 2. Then run:

```sh
bash linux/build-zaivi.sh
```

The launcher executable is written to `launcher/src-tauri/target/release/zaivi-launcher`. See [the Linux guide](linux/README.md) for setup and packaging details.

## Runtime files

The compatible Windows runtime is a separate component. A packaged installation expects it as `zaivi.exe`, together with matching `shader-replace/` data. This repository and its source archive do not include game files, save data, or downloaded runtime libraries. Configure the game and Proton paths in ZaiVI before launching.

## Project status

This is an experimental Linux project. The in-app update service is not configured for ZaiVI releases yet.

## Community

Join the [ZaiVI community on Discord](https://discord.gg/w6HeSRSCB4).

## License

The inherited source is distributed under the terms in `LICENSE`. Preserve the included third-party notices when redistributing the launcher or runtime components.
