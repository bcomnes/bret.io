---
layout: article
title: "You can just upgrade your (DIY) Steam Machine"
serif: false
publishDate: "2026-12-09T03:39:17.597Z"
image: img/IMG_6147.webp
---

In 2024, I [built a Steam Machine](../../2025/you-can-just-build-a-steam-machine/) before Valve announced the actual [Steam Machine](https://store.steampowered.com/hardware/steammachine).
It was a bit of a gamble at the time: hardware and software compatibility was the big question.
But it was also clear that the AI bubble wasn’t slowing down anytime soon and that hardware prices were creeping up and up every month. It felt like my last chance to get a decent gaming PC before it became completely unaffordable.

I’m happy (but sad about the prices) to say I was right on both counts!

This post is a (tardy, at this point) update on the build and what I’ve done with it, plus a few thoughts on the big announcements since then.

<figure class="borderless full-width-photo">
  <a class="imageSwipe" href="./img/IMG_6147.webp" data-pswp-width="4032" data-pswp-height="3024" target="_blank">
    <img fetchpriority="high" src="./img/IMG_6147.webp" width="4032" height="3024" alt="Living-room TV showing the SteamOS library with Death Stranding 2 selected">
  </a>
  <figcaption>The DIY Steam Machine in its new home. (Yes, I know the TV is too high. No, it’s not that big of a deal. Will address soon.)</figcaption>
</figure>

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_6145.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_6145.webp" width="3024" height="4032" alt="White Fractal Ridge case tucked behind the edge of the living-room TV">
    </a>
    <figcaption>Still comfortable living behind the TV. Merry Christmas! 🎄</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_6146.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_6146.webp" width="3024" height="4032" alt="Steam Controller on a dock beside the TV, with the back of the DIY Steam Machine in view">
    </a>
    <figcaption>Plenty of room for controller charging.</figcaption>
  </figure>
</div>

## A second NVMe drive

I added a second 2 TB drive, bringing the build to 4 TB of storage.

- SSD: [WD_BLACK SN850X 2 TB NVMe SSD (WDS200T2X0E)](https://link.amazon/B03cbVRx6) — $149.99 when I bought it on 2025-07-17; listed at $499.99 when I checked for this post.

<figure class="borderless">
  <a class="imageSwipe" href="./img/sn850x.webp" data-pswp-width="1500" data-pswp-height="475" target="_blank">
    <img loading="lazy" src="./img/sn850x.webp" width="1500" height="475" alt="WD_BLACK SN850X 2 TB M.2 NVMe SSD">
  </a>
  <figcaption>Can never have enough storage!</figcaption>
</figure>

### A new NVMe auto-mounter

SteamOS didn’t automatically mount the second internal NVMe drive on this build (because Steam Decks don’t have a second NVMe drive), so I adapted [scawp’s Steam Deck Mount External Drive](https://github.com/scawp/Steam-Deck.Mount-External-Drive) into [Steam Deck NVMe Auto Mount](https://github.com/bcomnes/Steam-Deck.Mount-NVMe-Drive). Despite the name, I made it for this DIY Steam Machine.

- **scawp’s version replaces Valve’s automount rule.** It handles USB and SD storage, plus some extra partitions on the Deck’s primary NVMe drive. It’s geared toward the Steam Deck and overrides the official mounting code.
- **My version adds a separate rule for secondary NVMe drives.** It mounts the second SSD at boot without touching the primary drive or taking over USB and SD mounting from SteamOS. Like upstream, it doesn’t need an `/etc/fstab` entry. The installer also marks its system files so SteamOS preserves them across updates.

Same idea as scawp’s, but mine is a slightly cleaner implementation: I won’t have to keep my mounter in sync if Valve updates its default rules.
Other than the occasional quirk, it’s worked flawlessly.

## An upgraded GPU

When the 9070 XT came out, it got good reviews, and it was clear its price would rocket past MSRP over the next few months.
Many Unreal Engine games couldn’t quite run at max settings in 4K on the RX 7700 XT, though it was great for 1440p gaming. Not that 4K matters a ton from 10 feet away, but this felt like my last chance to get a better card at a decent price, so I upgraded to a 9070 XT. (I listed the old 7700 XT in [Buy my graphics card](../buy-my-graphics-card/).)

- Original GPU: [GIGABYTE Radeon RX 7700 XT](https://link.amazon/B0fFtkFUS) — $399.97 when I bought it on 2024-08-02; around $678.03 when I checked for this post.
- New GPU: [ASUS Prime Radeon RX 9070 XT OC Edition (16 GB GDDR6)](https://link.amazon/B0cvC6wWx) — $719.99 when I bought it on 2025-08-05; listed at $1,045.00 when I checked for this post. 2.5-slot card.

<figure class="borderless">
  <a class="imageSwipe" href="./img/rx-9070-xt.webp" data-pswp-width="1500" data-pswp-height="666" target="_blank">
    <img loading="lazy" src="./img/rx-9070-xt.webp" width="1500" height="666" alt="ASUS Prime Radeon RX 9070 XT OC Edition graphics card">
  </a>
</figure>

The 9070 XT is still no NVIDIA 5090, but for the price, it really hits the sweet spot for 4K.
I’m definitely happy with the upgrade. Getting it to fit posed some challenges, though.

### How the 7700 XT fit

The RX 7700 XT had recessed power connectors, so the plugs and cables could tuck into the card’s profile.
(Props to Gigabyte for a great card design here.)
There was also room to keep all three original fans in the Ridge’s top bracket.
Here’s what that looked like before the swap.

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_1787.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_1787.webp" width="3024" height="4032" alt="Original Radeon RX 7700 XT installed in the Fractal Ridge with power cables tucked into its recessed connectors">
    </a>
    <figcaption>The old card’s recessed power connectors gave the cables room to tuck in well below the fans. Everything just worked, and the connectors didn’t stick out past the card.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_1788.webp" data-pswp-width="4032" data-pswp-height="3024" target="_blank">
      <img loading="lazy" src="./img/IMG_1788.webp" width="4032" height="3024" alt="Three ARCTIC P8 Slim fans fitted in the Fractal Ridge’s top bracket above the old GPU">
    </a>
    <figcaption>All three 80 mm ARCTIC fans fit in the top bracket above the old card. These helped a lot and looked cool.</figcaption>
  </figure>
</div>

### Failed 9070 fitment

The ASUS RX 9070 XT puts its three GPU power connectors right at the edge of the card. (Yes, three. I still prefer them to the newer 12VHPWR-style connectors.)
The connectors and cables stick out past the card, so I couldn’t fit the fans in the bracket alongside them.

I tried reusing the stock braided GPU power cables and fitting [MODDIY’s 180° U-turn PCIe power adapter with backplate](https://www.moddiy.com/products/5992/GPU-VGA-8Pin-6Pin-PCIE-U-Turn-180-Degree-Angle-Adapter-with-Backplate.html). Neither setup worked with the new card in the Ridge.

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
    <figcaption>The new GPU power cables got in the way of two fan positions in the Fractal Ridge’s top bracket.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/pcie-180-degree-adapter.webp" data-pswp-width="1280" data-pswp-height="1278" target="_blank">
      <img loading="lazy" src="./img/pcie-180-degree-adapter.webp" width="1280" height="1278" alt="MODDIY 180-degree U-turn PCIe GPU power adapter with backplate">
    </a>
    <figcaption>The 180° PCIe power adapter I tried. It’s cool, but it does NOT work in the Fractal Ridge.</figcaption>
  </figure>
</div>

### Successful 9070 fitment

Here’s what ended up working:

- Three GPU power cables: [MODDIY Dual Angled Mini 8 Pin PCIe Modular Cable with Low Profile Connector](https://www.moddiy.com/products/6451/Dual-Angled-Mini-8-Pin-PCIE-Modular-Cable-with-Low-Profile-Connector.html) — SKU `PCIE8-DA-MINI`, configured for Corsair Type 5 with ultra-soft silicone wire. I paid about $83.97 for the set.
- Two fan brackets: [jhiesey’s fan bracket on GitHub](https://github.com/jhiesey/bret-fan-bracket) · <a href="./bret-fan-adapter.stl" download>Download the STL</a>.
- Two slightly smaller fans: [Noctua NF-A6x15 PWM](https://www.amazon.com/dp/B0DJNX4CX4).

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3402.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3402.webp" width="3024" height="4032" alt="The Noctua NF-A6x15 PWM">
    </a>
    <figcaption>The smaller Noctua NF-A6x15 PWM slim fan.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3680.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3680.webp" width="3024" height="4032" alt="Fiddling with the Noctua silicone mounts">
    </a>
    <figcaption>Fiddling with how to mount the fan in the bracket.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3681.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3681.webp" width="3024" height="4032" alt="I ended up using screws here.">
    </a>
    <figcaption>More mounting fiddling.</figcaption>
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

To give the GPU pins more room, my friend and colleague [John](https://hiesey.com) and I designed a custom 3D-printed fan offset bracket.
We designed the bracket to fit an 80 mm fan mount, then shifted the smaller 60 mm fan (15 mm thick) as far to one side as it would go.
That gave the angled GPU power connector plenty of room to breathe and let me keep the Fractal Ridge’s top fan bracket.

<figure class="stl-viewer borderless" data-model="./bret-fan-adapter.stl" data-label="Interactive 3D model of the fan bracket">
  <div class="stl-viewer-preview" hidden></div>
  <figcaption>
    Fan bracket: <a href="https://github.com/jhiesey/bret-fan-bracket">jhiesey’s fan bracket on GitHub</a> · <a href="./bret-fan-adapter.stl" download>Download the STL</a>
    <div role="status"></div>
  </figcaption>
</figure>

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_3638.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
      <img loading="lazy" src="./img/IMG_3638.webp" width="3024" height="4032" alt="A path lit by cabins at AutoCamp Catskills at dusk">
    </a>
    <figcaption>John and I designed the fan offset bracket together during the Socket offsite at AutoCamp Catskills in New York.</figcaption>
  </figure>
</div>

## The Wireless HORI(ble)PAD for Steam came out

The Wireless HORIPAD for Steam came out sometime after the original post. I was so eager to get my hands on a controller with capacitive sticks and gyro that I imported one from Japan through eBay a few months before HORI released a US version. I think I paid about $100, roughly double MSRP.

<figure class="borderless full-width-photo">
  <a class="imageSwipe" href="./img/IMG_1966.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
    <img loading="lazy" src="./img/IMG_1966.webp" width="3024" height="4032" alt="HORI Wireless HORIPAD for Steam controller">
  </a>
  <figcaption>HORI’s Wireless HORIPAD for Steam came out before Valve’s new Steam Controller. It’s HORIble.</figcaption>
</figure>

Let’s not mince words: this controller stinks.

- It’s a Bluetooth controller, and the range, pairing, and connection without a clear line of sight all stink.
- The build quality is on par with McDonald’s Happy Meal toys.
- The gyro is broken. HORI won’t acknowledge or fix it. Sad, because it seems like a driver issue.
- The triggers are mushy and aren’t real triggers.
- There are 8BitDo controllers at the same price that are better by every measure.

Valve should never have approved the branding, and HORI should just stop selling this.

## The Steam Controller (2) rules

Valve’s Steam Controller finally came out.
It’s a Steam Deck without the screen, and it’s perfect!
It has everything you want for this setup:

- Controller: [Valve’s new Steam Controller](https://store.steampowered.com/hardware/steamcontroller)
- Capacitive sticks
- Four back paddles that can mirror or supplement the face buttons
- Two trackpads
- Capacitive grip detection, like the hand detection on VR controllers
- Haptics that KICK like a mule
- Dock: [Laser Bear Steam Controller Docking Stand](https://www.laserbear.net/products/steam-controller-2026-docking-stand?variant=47928894849236)

<figure class="borderless full-width-photo">
  <a class="imageSwipe" href="./img/IMG_4845.webp" data-pswp-width="3024" data-pswp-height="4032" target="_blank">
    <img loading="lazy" src="./img/IMG_4845.webp" width="3024" height="4032" alt="Steam Controller and its box on a desk">
  </a>
  <figcaption>Valve’s new Steam Controller.</figcaption>
</figure>

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_6148.webp" data-pswp-width="3024" data-pswp-height="3648" target="_blank">
      <img loading="lazy" src="./img/IMG_6148.webp" width="3024" height="3648" alt="Steam Deck, DualSense Edge, and Steam Controller lined up face-up on a desk">
    </a>
    <figcaption>The Steam Deck, DualSense Edge, and Steam Controller from the front.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_6149.webp" data-pswp-width="2660" data-pswp-height="3487" target="_blank">
      <img loading="lazy" src="./img/IMG_6149.webp" width="2660" height="3487" alt="Rear view of the Steam Deck, DualSense Edge, and Steam Controller showing their back buttons">
    </a>
    <figcaption>A comparison of the rear buttons on all three.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/IMG_6151.webp" data-pswp-width="4032" data-pswp-height="2273" target="_blank">
      <img loading="lazy" src="./img/IMG_6151.webp" width="4032" height="2273" alt="Steam Deck and Steam Controller on an orange dock beside a keyboard and mouse">
    </a>
    <figcaption>
      At my desk: the Steam Controller, a Steam Deck on <a href="https://store.steampowered.com/steamdeckdock">Valve’s Steam Deck Dock</a>, the <a href="https://link.amazon/B07kUOCV2" rel="sponsored">8BitDo Retro Xbox Mouse</a> and <a href="https://link.amazon/B0e33tgR7" rel="sponsored">Keychron K2 Keyboard</a>.
      Great setup.
    </figcaption>
  </figure>
</div>

Not much to say here: it’s really the perfect controller, and it costs about $100 less than the less capable DualSense Edge (also nice, but way overpriced).

## A new keyboard for the couch?

My <a href="https://link.amazon/B0fOo8zO5" rel="sponsored">Logitech K400 Plus</a> from the original build is still working great, but I pre-ordered the new framework media laptop which looks sweet.
Will post thoughts when it finally arrives.

<figure class="borderless full-width-photo">
  <a class="imageSwipe" href="./img/framework-wireless-touchpad-keyboard.webp" data-pswp-width="2720" data-pswp-height="932" target="_blank">
    <img loading="lazy" src="./img/framework-wireless-touchpad-keyboard.webp" width="2720" height="932" alt="Top view of the Framework Wireless Touchpad Keyboard">
  </a>
  <figcaption>The <a href="https://frame.work/products/framework-wireless-touchpad-keyboard">Framework Wireless Touchpad Keyboard</a>.</figcaption>
</figure>

## The real Steam Machine came out

<figure class="borderless">
  <a class="imageSwipe" href="./img/valve-steam-machine.webp" data-pswp-width="1232" data-pswp-height="706" target="_blank">
    <img loading="lazy" src="./img/valve-steam-machine.webp" width="1232" height="706" alt="Valve’s black cube-shaped Steam Machine with a blue light strip across the front">
  </a>
  <figcaption>Valve’s Steam Machine. Image: <a href="https://store.steampowered.com/hardware/steammachine">Valve</a>.</figcaption>
</figure>

People thought Valve was going to subsidize this thing and sell it for around $500–$600.
The 512 GB model launched at [$1,049 in the US](https://store.steampowered.com/news/group/45479024/view/685257114654870245), with Valve citing higher component costs.
There were some fake builds that tried to beat that price, but given what hardware costs today, it’s actually a fair price.
If you want a no-fuss TV or monitor setup like mine, I really do recommend picking one of these up.
I don’t expect prices to stop rising anytime soon.
Plus, you get an unbeatable form factor, top-tier hardware design, and some really cool aftermarket faceplate options.

<div class="figure-grid">
  <figure class="borderless">
    <a class="imageSwipe" href="./img/PM0106-Steam-Machine-Faceplate-pc-2.2.jpg.webp" data-pswp-width="1400" data-pswp-height="560" target="_blank">
      <img loading="lazy" src="./img/PM0106-Steam-Machine-Faceplate-pc-2.2.jpg.webp" width="1400" height="560" alt="Steam Machine faceplate with a monochrome weather display, shown alongside a close-up of the forecast">
    </a>
    <figcaption>The <a href="https://jsaux.com/products/faceplate-for-steam-machine?variant=52269891780828">JSAUX e-reader faceplate</a> doubles as a weather display.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/il_1588xN.8974169622_3sk5.jpg.webp" data-pswp-width="1588" data-pswp-height="1191" target="_blank">
      <img loading="lazy" src="./img/il_1588xN.8974169622_3sk5.jpg.webp" width="1588" height="1191" alt="Steam Machine with a retro monitor-style faceplate showing the Portal 2 menu">
    </a>
    <figcaption>A <a href="https://www.etsy.com/listing/4630015927/steam-machine-retro-pvm-faceplate-with">retro PVM faceplate from Etsy</a> showing <cite>Portal 2</cite>.</figcaption>
  </figure>
  <figure class="borderless">
    <a class="imageSwipe" href="./img/m2-res_480p.mp4" data-pswp-type="video" data-pswp-width="854" data-pswp-height="480">
      <img loading="lazy" src="./img/m2-res-poster.webp" width="854" height="480" alt="Steam Machine faceplate demo">
    </a>
    <figcaption>Another take on a Steam Machine faceplate, shared in <a href="https://www.reddit.com/r/steammachine/comments/1vf9ej8/what_if_a_faceplate_wasn">the original Reddit post</a>.</figcaption>
  </figure>
</div>

### SteamOS is more compatible now

When I wrote the original post, SteamOS 3.7 was the release that made this build practical. Valve’s [SteamOS 3.8 release notes](https://store.steampowered.com/news/app/1675200/view/694275728822244961) describe broader hardware compatibility, including improvements for AMD-powered handhelds **and desktops**. That doesn’t mean every PC is officially supported, but if you tried 3.7 and couldn’t get your hardware going, it’s worth another look.
I’ve also heard reports of people getting SteamOS running on some NVIDIA cards, but I haven’t tested that myself.

For a fresh install, head to Valve’s [official SteamOS site](https://store.steampowered.com/steamos/), grab the [SteamOS download for Deck, Machine, and PC](https://store.steampowered.com/steamos/download/?ver=steamdeck), and follow the [installation and repair guide](https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227) instead of my old 3.7 walkthrough. Back up anything you want to keep before choosing the wipe-and-install option.

<figure class="borderless full-width-photo">
  <a class="imageSwipe" href="./img/steamos-website.webp" data-pswp-width="1984" data-pswp-height="2490" target="_blank">
    <img loading="lazy" src="./img/steamos-website.webp" width="1984" height="2490" alt="Valve’s SteamOS website showing the SteamOS logo, key features, and game compatibility information">
  </a>
  <figcaption>Valve’s <a href="https://store.steampowered.com/steamos/">SteamOS website</a>.</figcaption>
</figure>

Valve’s [SteamOS recovery image archive](https://steamdeck-images.steamos.cloud/steamdeck/?C=M&O=D) still has the [March 2025 unstable build](https://steamdeck-images.steamos.cloud/steamdeck/20250320.1000/?C=M&O=D) from my old guide.

## In conclusion

Buy or build a Steam Machine! Before you can’t afford to! The future is mostly bright here.

## Related posts

- [You can just build a Steam Machine](../../2025/you-can-just-build-a-steam-machine/) — The original DIY build.
- [It's Time to Install SteamOS 3.7](../../2025/its-time-to-install-steamos-3.7/) — My original install notes, kept for historical reference.
- [Bazzite Isn't SteamOS](../../2025/bazzite-isnt-steamos/) — How Bazzite and SteamOS differ.

## Syndications

- <a href="https://www.reddit.com/r/gamingonlinuxsub/comments/1ygh0sy/you_can_just_upgrade_your_diy_steam_machine/" rel="syndication" class="u-syndication">r/gamingonlinuxsub</a>
- <a href="https://www.reddit.com/r/linux_gaming/comments/1yggyop/you_can_just_upgrade_your_diy_steam_machine/" rel="syndication" class="u-syndication">r/linux_gaming</a>
- <a href="https://www.reddit.com/r/SteamOS/comments/1yggyg9/you_can_just_upgrade_your_diy_steam_machine/" rel="syndication" class="u-syndication">r/SteamOS</a>
- <a href="https://www.reddit.com/r/sffpc/comments/1ygz8l1/updates_on_a_2024_diy_steam_machine_fractal_ridge/" rel="syndication" class="u-syndication">r/sffpc</a>
- <a href="https://x.com/bcomnes/status/2130518376623804877" rel="syndication" class="u-syndication">X</a>
- <a href="https://bsky.app/profile/bret.io/post/3n47jbbrxgk22" rel="syndication" class="u-syndication">Bluesky</a>
- <a href="https://fosstodon.org/@bcomnes/117754447464616709" rel="syndication" class="u-syndication">Mastodon (Fosstodon)</a>

<small><em>This post contains Amazon affiliate links.</em></small>
