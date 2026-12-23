---
sidebar_label: Build Exec Command (build:exec)
---

# Build Exec Command (build:exec)

`burger-api build:exec` builds your app into a single executable file. It runs on a machine without Bun installed. Your routes, pages and files are inside it.

```bash
burger-api build:exec
```

The file is written to `.build/executable/`. To build for another operating system, pass `--target`:

```bash
burger-api build:exec --target bun-linux-x64
burger-api build:exec --target bun-windows-x64
burger-api build:exec --target bun-darwin-arm64
```

Options:

- `--outfile <path>`: where to write the executable. On Windows, `.exe` is added if missing.
- `--target <target>`: the operating system and CPU to build for.
- `--no-minify`: build without minifying the code.
- `--no-bytecode`: build without bytecode (the app starts more slowly).
- `--trim`: leave out the parts of Bun your app does not use, for a smaller file. Needs Bun 1.5.
- `--aot`: compile your app to machine code. Experimental. Needs Bun 1.5.

## Make the file smaller

Use both options for the smallest file:

```bash
burger-api build:exec --aot --trim
```

`--aot` checks your types first, so a type error stops the build. It builds only for the system you are on, so you cannot use it with `--target` for another one. Test the executable before you deploy it.

`burger-api build --compile` does the same thing as `build:exec`.

## Related

- [Build Command](/docs/cli/build)
- [Burger API CLI Tool](/docs/getting-started/cli)
