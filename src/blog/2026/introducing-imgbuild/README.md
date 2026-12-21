---
layout: article
title: "Introducing imgbuild"
serif: false
publishDate: "2026-12-21T19:43:02.112Z"
handlebars: false
description: "How I use imgbuild to make ready-to-flash Linux images on macOS and Linux."
tags: [imgbuild, Go, CLI, Linux, macOS, Raspberry Pi, Arch Linux, Alpine Linux]
image: /portfolio-img/imgbuild.webp
---

<figure class="borderless">
  <a href="https://github.com/bcomnes/imgbuild"><img src="/portfolio-img/imgbuild.webp" width="1280" height="640" alt="imgbuild — Ready-to-flash Linux images"></a>
</figure>

Introducing [`imgbuild`](https://github.com/bcomnes/imgbuild), a tool for making ready-to-flash Linux disk images on macOS and Linux, aimed at SBCs and mini PCs.

*[SBCs]: Single-board computers

Give `imgbuild` a base disk image or a root filesystem tarball, tell it how to mount or create the partitions, and give it a script to run inside the target filesystem.
It produces a raw `.img` file and can optionally compress it and write a checksum.
You then take that image and flash it onto the SD card, NVMe or boot drive with whatever tool is most appropriate for the target host.
When the system boots for the first time, its bootstrapped with your credentials and critical drivers or packages and is ready to go!

It supports `x86_64`, `arm64`, and `armv7` images.
I wrote it with Raspberry Pis and mini PCs like [Beelinks](https://www.bee-link.com) in mind, but the process isn't tied to those machines.
It's written in go, and ships a single static binary that includes all the tools for the job, bringing order to a previously chaotic and messy procedure that I used to rely on.

## Example: Set a hostname before first boot

Here is a super contrived example: setting a custom hostname prior to first book

Install `imgbuild` with Homebrew on macOS or download on Linux:

```sh
brew install bcomnes/tap/imgbuild
imgbuild version
```

Here's a stripped-down version of the [Arch Linux x86-64 example](https://github.com/bcomnes/imgbuild/tree/HEAD/examples/archlinux-x86_64).
It downloads the official [QCOW2](https://en.wikipedia.org/wiki/Qcow) image, verifies its checksum, and mounts partition 3 as `/` so we can set the hostname before the machine ever boots.

Save this as `imgbuild.json`:

```json
{
  "$schema": "https://raw.githubusercontent.com/bcomnes/imgbuild/v0/pkg/schema/imgbuild-v1.schema.json",
  "vars": { "hostname": "workbench" },
  "source": {
    "urls": ["https://geo.mirror.pkgbuild.com/images/latest/Arch-Linux-x86_64-basic.qcow2"],
    "checksum_url": "https://geo.mirror.pkgbuild.com/images/latest/Arch-Linux-x86_64-basic.qcow2.SHA256",
    "checksum_type": "sha256"
  },
  "image": {
    "path": "arch.img",
    "partitions": [{ "index": 3, "mountpoint": "/" }]
  },
  "provision": [
    { "type": "shell", "script": "bootstrap.sh", "env": { "TARGET_HOSTNAME": "${hostname}" } }
  ]
}
```

Put `bootstrap.sh` alongside it:

```sh
#!/bin/sh
printf '%s\n' "$TARGET_HOSTNAME" > /etc/hostname
```

The script runs in a `chroot`, so `/` is the mounted Arch filesystem, not the host's root filesystem.

You only need these two files in the same directory:

```text
.
├── bootstrap.sh
└── imgbuild.json
```

From that directory, validate the config without building an image:

```sh
imgbuild validate imgbuild.json
```

Then build `arch.img` using the command for your host:

```sh
# macOS
imgbuild build imgbuild.json

# Linux
sudo imgbuild build imgbuild.json
```

Want a different hostname for one build? Pass `-var` instead of editing the JSON:

```sh
imgbuild build -var hostname=lab-box imgbuild.json
```

Once you have an image, just flash it to your device!

## Separating out my images from the tool

In [raspi-packer](https://github.com/bcomnes/raspi-packer), the tooling and my image definitions lived together.
This was due to the fact the prior tool stack was so laborious to set up that adding additional separation from my image definitions was too much overhead to maintain.

Since the tooling is down to a single tool now, I broke off [brets-os-images](https://github.com/bcomnes/brets-os-images) which contain my specific customizations and images that I maintain for various machines around my house. Feel free to reference that for a more in depth example.

## The old workflow

Before `imgbuild`, I used [HashiCorp's Packer](https://developer.hashicorp.com/packer) with [packer-plugin-builder-arm](https://github.com/mkaczanowski/packer-plugin-builder-arm) in my [raspi-packer](/blog/2023/previous-projects/#arch-arm) project.
That setup served me well from the Raspberry Pi 3 through the Pi 4, CM4, Pi 5, and CM5.
The core idea was already there: mount a Linux image and run the setup scripts inside it.

The iteration loop sucked, though:

- I never got it running directly on macOS without Docker or another compatibility layer.
- I mostly ran it in GitHub Actions as a result.
- That made local debugging and iteration slow: even a small provisioning change meant another trip through CI.
- Packer was built for a broader job than I needed. Its built-in workflows felt better suited to VM images and [Vagrant boxes](https://developer.hashicorp.com/packer/integrations/hashicorp/vagrant/latest/components/post-processor/vagrant) than to disk images I could flash onto physical hardware.
- HashiCorp felt like a post-acquisition zombie after [IBM bought it](https://newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform).
  Watching [HCP Terraform go down for more than five days](https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W), with [multi-day gaps between public updates](https://www.cybrsecmedia.com/ibms-hashicorp-locks-cloud-customers-out-for-fifth-day-after-breach/), didn't exactly change my mind.
- Keeping up with breaking changes in [Packer releases](https://github.com/hashicorp/packer/releases) was a chore.
- Keeping up with the [ARM builder plugin releases](https://github.com/mkaczanowski/packer-plugin-builder-arm/releases) was another chore.
- Neither tool handled all the compression formats I needed, so I had to install extra tools locally and in CI.

I still wanted to build in CI when it made sense, just not for every little tweak.

## How it works

`imgbuild` keeps the same offline provisioning approach as the Packer ARM plugin: mount the image's partitions and run provisioning scripts in a `chroot` without booting the target image.
On Linux, it does that directly on the host using loop devices and mounts.
If the image targets a different CPU architecture, `imgbuild` uses its bundled QEMU user-mode emulators to run the target's binaries inside the `chroot`.
That lets you build an ARM image on an x86-64 Linux host, or the other way around, without installing QEMU separately.

What changed for me was being able to run that same workflow on macOS without setting up Docker or a separate VM, a requirement of the packer workflow.
`imgbuild` boots a small, bundled Alpine Linux VM using Apple's [Virtualization framework](https://developer.apple.com/documentation/virtualization), attaches the raw image as a virtual disk, and runs the same Linux provisioning code inside the VM.
The VM is temporary and runs without `sudo` on macOS.
The `imgbuild` binary bundles the Alpine VM assets and QEMU user-mode emulators, so there's no need to install Docker, Lima, or QEMU separately.
On Apple Silicon, `imgbuild` can also use Apple's Rosetta for Linux to run x86-64 binaries.

Let me know if you try it out!
This is a great workflow!
