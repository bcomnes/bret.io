---
layout: article
title: "Deploy to Neocities Interview"
description: "I talked with The Notification App about building deploy-to-neocities, who uses it, and why I consider it finished."
canonicalUrl: "https://thenotification.app/coding-projects/interview-deploy-to-neocities"
image: "img/deploy-to-neocities-og.jpg"
serif: true
publishDate: "2026-12-10T17:49:46.763Z"
handlebars: false
---

<img class="interview-logo" src="./img/deploy-to-neocities.webp" alt="Deploy to Neocities banner showing an arrow from GitHub Actions to the Neocities cat over a desert mountain landscape" width="2560" height="1280">

I was approached the other month by Nicolas Montani from [The Notification App][original] to interview about [deploy-to-neocities].
Initially I wasn't sure if this was some elaborate SEO juice scheme or an authentic attempt at surfacing insights from open source developers, but then decided it doesn't matter!
I get to babel about one of my dozens of random open source toys.
The interview was almost certainly AI assisted (what isn't in 2026), but it was a fine substrate to share some history and reflection on a project I've otherwise not discussed much.
So thank you Nicolas for the opportunity!

The full Q&A below originally appeared in [The Notification App’s Coding Projects series][original] on November 18, 2026.

## The interview

### How did [deploy-to-neocities] start? Were you scratching your own itch publishing a site to Neocities?

When I was living in Portland around 2017 I met [Kyle Drake](https://github.com/kyledrake) at an [IndieWebCamp](https://indieweb.org/IndieWebCamps) and found out about [Neocities](https://neocities.org/), a project he started.
I never used [geocities](https://en.wikipedia.org/wiki/GeoCities) much when it was a thing but of course felt nostalgic for early internet history and was super supportive of a platform dedicated to small personal hand crafted websites.
I was hosting my blog on [GitHub pages](https://pages.github.com/) and later [Netlify](https://www.netlify.com/), and liked having my source code checked into git.
There were some tools available to upload websites to Neocities automatically in GitHub actions, but they were all pretty primitive and uploaded the entire site every time, which becomes less sustainable over time.
Hence, I started deploy-to-neocities, a tool to efficiently deploy to Neocities using content-aware diffing techniques, so that only the files that changed needed to upload.

My approach to open source is: open source for 1.
I write something I need and as long as it has value to me, I will maintain it.
By not cutting corners, even for projects just intended for myself, it makes the project sustainable and more maintainable, and by nature, others can also benefit from it.
Growth isn't the goal here, but it is nice to see things grow organically.
This was the approach I took with deploy-to-neocities.

> “By not cutting corners, even for projects just intended for myself, it makes the project sustainable and more maintainable, and by nature, others can also benefit from it.”

### Who uses it today? Any surprising ways people use it that you didn't expect?

A bunch of people.
Publicly, it just crossed over 1000 sites using the tool (see [the dependents](https://github.com/bcomnes/deploy-to-neocities/network/dependents)).

I like seeing younger people and teenagers use the tool because it means they are not only learning how to publish on the web with html and css, but also learning important developer tooling and collaboration tools like git.
It's also interesting to see how they use the medium as a canvas for self expression.
I've also seen a number of small indie devs and agencies use it for professional and serious use cases.
It's also used for a lot of highly niche adult content and writing which was surprising to me.
Overall it seems to support independent creators who want no-nonsense tooling for their personal websites.
I hope it serves them well!

### What was the hardest technical decision?

Error handling.
The Neocities API is great but when you have a user base they throw every random permutation of good and bad ideas at the tool, and getting the error handling right took a few iterations.
Also error handling sucks in JavaScript.

### What's the stack, and why did you choose it? Why keep async-neocities as a separate library under the Action, and what did the move to v5 involve?

The abstraction ladder most projects should take are: reusable library → cli → GitHub actions

I tried to keep it as vanilla node.js as possible.
It has a few common deps that I trust or also wrote myself.
Over time I migrated to supporting typescript via JSDoc and converted an ecosystem test runner to the default node.js test runner to cut down on dependency churn.

Github actions are convenient way to ship a node.js tool to projects not using node.js.
The [async-neocities] cli is the best fit for projects using node though, since you can deploy locally off your own computer as well as in CI.

V5 was a rewrite that improved a bunch of things and also incorporated ideas and skills I improved on since the time of starting the project.

### If you started deploy-to-neocities again today, what would you do differently?

Not much.
Maybe write it in go?

### What's next for the project?

Maintenance!
Support!
Bug fixes!
The project is finished, so as long as I use it I will continue to support it.

> “The project is finished, so as long as I use it I will continue to support it.”

### Beyond this project, how do you keep track of what your own software is doing (alerts, monitoring, notifications)?

I run [breadcrum.net](https://breadcrum.net/) which requires real monitoring and status page updates.
Using grafana and betterstack for that.
People email me about that going down.
Async-neocities and deploy-to-neocities I occasionally get issues opened, and it's usually someone new doing something weird.
Those come in via GitHub notifications.
Otherwise, Kyle maintains Neocities very well on his own.

### Is there anything else you'd like readers to know, about the project or about you?

If you like deploy to Neocities, and indie passion projects, check out my other projects:

- [breadcrum.net](https://breadcrum.net/): Internet bookmarking with full text archiving and audio and video podcasting support (stuff you bookmark ends up in a personal podcast feed if it has audio or video on the page)
- [domstack.net](https://domstack.net/): A thoughtfully designed static site generator that goes great with deploy to Neocities.
- My socials: [bret.io](https://bret.io/), [X](https://x.com/bcomnes), [Bluesky](https://bsky.app/profile/bret.io), [LinkedIn](https://www.linkedin.com/in/bcomnes/)

I also have my first iOS app coming out soon (a bittorrent remote app): <https://x.com/bcomnes/status/2111495418198802462>

[original]: https://thenotification.app/coding-projects/interview-deploy-to-neocities
[deploy-to-neocities]: https://github.com/bcomnes/deploy-to-neocities
[async-neocities]: https://github.com/bcomnes/async-neocities
