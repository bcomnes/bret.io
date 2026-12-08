---
layout: article
title: "You can just upgrade your (DIY) Steam Machine"
serif: false
publishDate: "2026-12-05T17:08:32.954Z"
image: img/og.webp
---

In 2024, I [built a Steam Machine](../../2025/you-can-just-build-a-steam-machine/) a few years before Valve announced the actual [Steam Machine](https://store.steampowered.com/hardware/steammachine).
It was a bit of a gamble at the time, hardware / software compatibility being the major question.
But it was also clear the AI bubble wasn't slowing down anytime soon, and that hardware prices were beginning so creep up and up every month, so it seemed like a last chance to get a decent gaming pc before it became completely unaffordable.

I'm happy (but sad about the prices) to say I was correct on both bets!

This blogpost is a (tardy at this point) update on the build, what I've done with it since along with a few additional reflections on the significant announcements that happened since then.

## I added a second NVMe

I added a second 2 TB drive, bringing the build to 4 TB of storage.

- SSD: [WD_BLACK SN850X 2 TB NVMe SSD (WDS200T2X0E)](https://link.amazon/B03cbVRx6) — $149.99 when I bought it on 2025-07-17; listed at $499.99 when I checked for this post. M.2 2280, rated for up to 7,300 MB/s reads and 6,300 MB/s writes.

<figure class="borderless">
  <a class="imageSwipe" href="./img/sn850x.webp" data-pswp-width="1500" data-pswp-height="475" target="_blank">
    <img loading="lazy" src="./img/sn850x.webp" width="1500" height="475" alt="WD_BLACK SN850X 2 TB M.2 NVMe SSD">
  </a>
  <figcaption>Can never have enough storage!</figcaption>
</figure>

### I wrote an auto-mounter

SteamOS didn’t automatically mount the second internal NVMe drive on this build (because Steam Decks don't have a second NVMe drive), so I adapted [scawp’s Steam Deck Mount External Drive](https://github.com/scawp/Steam-Deck.Mount-External-Drive) into [Steam Deck NVMe Auto Mount](https://github.com/bcomnes/Steam-Deck.Mount-NVMe-Drive). Despite the name, I made it for this DIY Steam Machine.

- **scawp's replaces Valve’s automount rule.** It handles USB and SD storage, plus some extra partitions on the Deck’s primary NVMe drive.
- **My version adds a separate rule for secondary NVMe drives.** It mounts the second SSD at boot without touching the primary drive or taking over USB and SD mounting from SteamOS. Like upstream, it doesn’t need an `/etc/fstab` entry. The installer also registers its system files to be preserved across SteamOS updates.

Same concept, slightly cleaner implementation according to my preferences. 
Other than the occasional quirk, this has worked flawlessly.

## I upgraded the GPU

When the 9070 XT came out, it received good reviews and it was clear it prices were going to rocket past MSRP in the new few months.
Additionally, many Unreal engine games couldn't quite run full settings at 4k on a RX 7700. Not that 4k matters a ton at 10 feet distances, but given that it seemed like the last chance to get a better card for a decent price I upgraded the build to a 9070 XT. (I listed the old 7700 XT in [Buy my graphics card](../buy-my-graphics-card/).)

- Original GPU: [GIGABYTE Radeon RX 7700 XT](https://link.amazon/B0fFtkFUS) — $399.97 when I bought it on 2024-08-02; around $678.03 when I checked for this post.
- New GPU: [ASUS Prime Radeon RX 9070 XT OC Edition (16 GB GDDR6)](https://link.amazon/B0cvC6wWx) — $719.99 when I bought it on 2025-08-05; listed at $1,045.00 when I checked for this post. 2.5-slot card.

<figure class="borderless">
  <a class="imageSwipe" href="./img/rx-9070-xt.webp" data-pswp-width="1500" data-pswp-height="666" target="_blank">
    <img loading="lazy" src="./img/rx-9070-xt.webp" width="1500" height="666" alt="ASUS Prime Radeon RX 9070 XT OC Edition graphics card">
  </a>
</figure>

The 9070 XT is still no nvidia 5090, but for the price it really hits the sweet spot for 4K. 
Definitely happy with the upgrade.

### How it used to work in the Fractal Ridge

The old RX 7700 XT had recessed power connectors, so the plugs and cables could tuck into the card’s profile. There was also room to keep all three original fans in the Ridge’s top bracket. Here’s what that looked like before the swap.

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_1787.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_1787.webp" width="3024" height="4032" alt="Original Radeon RX 7700 XT installed in the Fractal Ridge with power cables tucked into its recessed connectors">
    </a>
    <figcaption>The old card’s recessed power connectors gave the cables room to tuck in well below the fans.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_1788.webp" data-pswp-width="4032" data-pswp-height="3024" target="_blank">
      <img loading="lazy" src="./img/IMG_1788.webp" width="4032" height="3024" alt="Three ARCTIC P8 Slim fans fitted in the Fractal Ridge’s top bracket above the old GPU">
    </a>
    <figcaption>All three 80 mm ARCTIC fans fit in the top bracket above the old card.</figcaption>
  </figure>
</div>

### What didn’t work in the Fractal Ridge

The Asus RX 9070 XT places the 3 (yes 3), GPU power connectors at the very edge of the card.
This pushed the cables into the area for the fan bracket, so I could no longer fit fans in the fan bracket, and it was putting quite a bit of pressure on the connectors.

I tried reusing the old GPU power cables and fitting [MODDIY’s 180° U-turn PCIe power adapter with backplate](https://www.moddiy.com/products/5992/GPU-VGA-8Pin-6Pin-PCIE-U-Turn-180-Degree-Angle-Adapter-with-Backplate.html). Neither setup worked with the new card in the Ridge.

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3315.webp" data-pswp-width="4032" data-pswp-height="3024" target="_blank">
      <img loading="lazy" src="./img/IMG_3315.webp" width="4032" height="3024" alt="MODDIY's right angle connectors interfering with the Fractal Ridge top frame">
    </a>
    <figcaption>The MODDIY adapter interfered with the Ridge’s top frame.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3316.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3316.webp" width="3024" height="4032" alt="Another angle of why the right angle connectors don't work.">
    </a>
    <figcaption>Another angle showing why the adapter didn’t fit.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3317.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3317.webp" width="3024" height="4032" alt="The inflexible braided cables, interfering with the fan bracket space.">
    </a>
    <figcaption>The stiff braided cables took up space needed by the top fan bracket.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3318.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3318.webp" width="3024" height="4032" alt="Graphics card and wiring inside the open case">
    </a>
    <figcaption>The graphics card and original wiring inside the open case.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/pcie-180-degree-adapter.webp" data-pswp-width="1280" data-pswp-height="1278" target="_blank">
      <img loading="lazy" src="./img/pcie-180-degree-adapter.webp" width="1280" height="1278" alt="MODDIY 180-degree U-turn PCIe GPU power adapter with backplate">
    </a>
    <figcaption>The 180° PCIe power adapter I tried.</figcaption>
  </figure>
</div>

### What worked

What ended up working was:

- 3x GPU power cables: [MODDIY Dual Angled Mini 8 Pin PCIe Modular Cable with Low Profile Connector](https://www.moddiy.com/products/6451/Dual-Angled-Mini-8-Pin-PCIE-Modular-Cable-with-Low-Profile-Connector.html) — SKU `PCIE8-DA-MINI`, configured for Corsair Type 5 with ultra-soft silicone wire. I paid about $83.97 for the set.
- 2x Fan bracket: [jhiesey’s fan bracket on GitHub](https://github.com/jhiesey/bret-fan-bracket) · <a href="./bret-fan-adapter.stl" download>Download the STL</a>
- 2x Slightly smaller fans [Noctua NF-A6x15 PWM](https://www.amazon.com/dp/B0DJNX4CX4).


<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3402.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3402.webp" width="3024" height="4032" alt="The Noctua NF-A6x15 PWM">
    </a>
    <figcaption>The slimmer Noctua NF-A6x15 PWM fan.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3680.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3680.webp" width="3024" height="4032" alt="Fiddling with the Noctua silicone mounts">
    </a>
    <figcaption>Trying out the Noctua silicone mounts.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3681.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3681.webp" width="3024" height="4032" alt="I ended up using screws here.">
    </a>
    <figcaption>I ended up using screws here.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3682.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3682.webp" width="3024" height="4032" alt="Side view of a fan and its mounting plate. This was not how I ended up mounting them.">
    </a>
    <figcaption>A side view of an early mounting arrangement. This isn’t how I ended up mounting the fans.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3683.webp" data-pswp-width="4032" data-pswp-height="3024" target="_blank">
      <img loading="lazy" src="./img/IMG_3683.webp" width="4032" height="3024" alt="Two Noctua fans and one black fan mounted in a row inside the case">
    </a>
    <figcaption>The new fan setup inside the Fractal Ridge.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3684.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3684.webp" width="3024" height="4032" alt="The angled and extra flexy GPU cables to give a sense of dimensions.">
    </a>
    <figcaption>The angled, flexible GPU power cables and the space they had to fit in.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3685.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3685.webp" width="3024" height="4032" alt="Close-up of a mounted Noctua fan and its rubber fasteners. This was the final arrangement.">
    </a>
    <figcaption>A close-up of the Noctua fan and rubber fasteners in the final arrangement.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3686.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3686.webp" width="3024" height="4032" alt="Final Assembly. Tight fit but nothing is stressed or under pressure.">
    </a>
    <figcaption>The final assembly. It’s a tight fit, but nothing is under pressure.</figcaption>
  </figure>
</div>

### 3D-printed fan mount

To give the GPU pins more room, my friend and colleague John and I designed a custom 3D printed fan offset.
We took the standard dimensions of an 80mm fan for the bracket, then offset a 15mm fan as far over as it would go.
This design worked and give the angled GPU power connector plenty of room to breath while still preserving the Fractal ridge top fan bracket.

- Fans: [Noctua NF-A6x15 PWM](https://www.amazon.com/dp/B0DJNX4CX4).
- Fan bracket: [jhiesey’s fan bracket on GitHub](https://github.com/jhiesey/bret-fan-bracket) · <a href="./bret-fan-adapter.stl" download>Download the STL</a>

<figure class="stl-viewer borderless" data-model="./bret-fan-adapter.stl" data-label="Interactive 3D model of the fan bracket">
  <div class="stl-viewer-preview" hidden></div>
  <figcaption role="status"></figcaption>
</figure>

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3638.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3638.webp" width="3024" height="4032" alt="A path lit by cabins at AutoCamp Catskills at dusk">
    </a>
    <figcaption>John and I designed the fan offset bracket together during the Socket offsite at AutoCamp Catskills in New York.</figcaption>
  </figure>
</div>


## The Steam Controller came out

- talk about how hori-ble the horipad controller was.


In the original build I had a whole section about trying to get Steam Deck–style controls on the couch. The original Steam Controller and the DualSense Edge each got part of the way there. Before Valve released its new controller, HORI came out with the officially licensed Wireless HORIPAD for Steam.

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_1966.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_1966.webp" width="3024" height="4032" alt="HORI Wireless HORIPAD for Steam controller">
    </a>
    <figcaption>HORI’s Wireless HORIPAD for Steam came out before Valve’s new Steam Controller.</figcaption>
  </figure>
</div>

Valve’s new Steam Controller brings the pieces I was looking for together in one controller: two trackpads, gyro, and rear buttons.

- Controller: [Valve’s new Steam Controller](https://store.steampowered.com/hardware/steamcontroller).
- Dock: [Laser Bear Steam Controller Docking Stand](https://www.laserbear.net/products/steam-controller-2026-docking-stand?variant=47928894849236).

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_4845.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_4845.webp" width="3024" height="4032" alt="Steam Controller and its box on a desk">
    </a>
    <figcaption>Valve’s new Steam Controller.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/laser-bear-steam-controller-stand.webp" data-pswp-width="2000" data-pswp-height="915" target="_blank">
      <img loading="lazy" src="./img/laser-bear-steam-controller-stand.webp" width="2000" height="915" alt="Steam Controller on an orange Laser Bear docking stand next to a Steam Deck">
    </a>
    <figcaption>The Laser Bear docking stand holds the Steam Controller upright.</figcaption>
  </figure>
</div>

## The real Steam Machine came out

- Get images of the actual steam machine and maybe some of the cool faceplates
- link to the new install guide and annoucements
-

### SteamOS is more compatible now

When I wrote the original post, SteamOS 3.7 was the release that made this build practical. Valve says SteamOS 3.8 improved compatibility with more AMD-powered handhelds **and desktops**. That doesn’t mean every PC is officially supported, but if you tried 3.7 and couldn’t get your hardware going, it’s worth another look.

If you’re starting fresh, use Valve’s [SteamOS download for Deck, Machine, and PC](https://store.steampowered.com/steamos/download/?ver=steamdeck) and follow its [installation and repair guide](https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227), not my old 3.7 walkthrough. Back up anything you want to keep before choosing the wipe-and-install option.

## Related posts

- [You can just build a Steam Machine](../../2025/you-can-just-build-a-steam-machine/) — The original DIY build.
- [It's Time to Install SteamOS 3.7](../../2025/its-time-to-install-steamos-3.7/) — My original install notes, kept for historical reference.
- [Bazzite Isn't SteamOS](../../2025/bazzite-isnt-steamos/) — How Bazzite and SteamOS differ.
