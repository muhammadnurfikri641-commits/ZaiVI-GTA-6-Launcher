# ZaiVI

ZaiVI is an experimental Linux launcher for running the existing Windows game
core through Proton. The launcher source and UI are maintained here; the game
core is a separate runtime component and is not built from this repository.

## Build on Linux

Use x86-64 Linux with Rust from `rust-toolchain.toml`, Node.js 24, pnpm, and the
GTK/WebKit development packages needed by Tauri 2. Then run:

```sh
bash linux/build-zaivi.sh
```

The executable is written to
`launcher/src-tauri/target/release/zaivi-launcher`.

## Runtime

ZaiVI uses Proton and expects the compatible game core beside the launcher as
`vodka.exe`, plus the matching `shader-replace/` data. It does not include a
game, save data, user settings, or downloaded runtime libraries in the source
tree. Configure the game and Proton paths in ZaiVI before launching.

## Project status

This is a local Linux revival in progress. The in-app update service is not
configured for ZaiVI releases yet. Do not treat the staged release archive as
a published or supported release until its repository, update endpoint, and
release process are configured.

## License and upstream

The inherited source is distributed under the terms in `LICENSE`. Preserve
the included third-party notices when redistributing the launcher or its
runtime components.
