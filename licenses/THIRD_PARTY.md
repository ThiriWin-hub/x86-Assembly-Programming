
# Third-Party Components

This project uses third-party software to provide a browser-based
x86 Assembly programming environment.

## v86 Emulator

- Website: https://copy.sh/v86/
- Source: https://github.com/copy/v86
- Upstream licence: BSD-2-Clause
- Files: libv86.js, v86.wasm
- Exact build version: Not yet verified

## SeaBIOS and VGA BIOS

- Source: https://github.com/coreboot/seabios
- Files: seabios.bin, vgabios.bin
- Exact build versions: Not yet verified

## Linux Kernel

- Version: 6.8.12
- Licence: GPL-2.0-only
- Source project: https://www.kernel.org/
- Binary origin: https://i.copy.sh/buildroot-bzimage68.bin
- File: buildroot-bzimage68.bin
- Corresponding build source and configuration: Not yet verified

## BusyBox

- Version: 1.21.1
- Licence: GPL-2.0-only
- Website: https://busybox.net/
- Binary origin:
  https://busybox.net/downloads/binaries/1.21.1/busybox-i686
- Included in the generated initramfs.cpio.gz
- Corresponding build source and configuration: Not yet verified

## File Integrity

SHA-256 checksums for the original local third-party binaries
are recorded in SHA256SUMS.txt.

## Redistribution Status

This document records component origins and known versions.
It does not replace the original licence texts, copyright
notices or corresponding source-code requirements.

Redistribution requirements must be verified before public
deployment.
