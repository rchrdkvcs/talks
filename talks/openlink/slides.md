---
theme: default
title: "Openlink: own your links"
slug: openlink
event: Business English · Create Your Own Start-Up
date: 2026-12-02
lang: en
description: Investor pitch for Openlink, a self-hosted short link and QR code platform, with a €1M seed plan that includes a rebrand away from a crowded name.
status: ready
tags:
  - startup
  - pitch
  - saas
  - open-source
links: {}
template: conference
highlighter: shiki
css: unocss
colorSchema: light
transition: fade-out
mdc: true
fonts:
  sans: DM Sans
  serif: Bodoni Moda
layout: cover
glowSeed: openlink
duration: 8min
timer: countdown
---

<div text-sm op50 tracking-widest uppercase mb-4>Business English · Create Your Own Start-Up</div>

# Openlink

<div op50 text-xl mt-4>
Short links and QR codes. Your domain. Your data.
</div>

<div class="ol-scramble" mt-8 data-scramble="https://shop.example.com/summer/campaign?utm_source=flyer&utm_medium=qr|go.example.com/summer" />

<div mt-8 flex="~ gap-2 wrap">
  <div class="chip"><div i-ph-link-duotone text-blue-600 /> Short links</div>
  <div class="chip"><div i-ph-qr-code-duotone text-amber-600 /> QR codes</div>
  <div class="chip"><div i-ph-hard-drives-duotone text-lime-600 /> Self-hosted</div>
  <div class="chip"><div i-ph-github-logo-duotone text-purple-600 /> Open source</div>
</div>

<!--
[0:00 · 20 s]

Good afternoon, everyone.

How many links did you click today? [pause] Most of them went through a service like **Bitly** or **TinyURL**.

I'm the founder of **Openlink**: short links and QR codes, **on your own domain**, with **your own data**.

One thing about the name: we're going to change it. More on that later.

[Slow. Smile. Look at the room, not the screen.]
-->

---
glow: top
---

# Every link you share is rented

<div grid="~ cols-[max-content_min-content_auto] gap-x-5 gap-y-8 items-center" mt-12 text-xl>
  <div i-ph-globe-hemisphere-west-duotone text-blue-600 text-3xl v-click="1" />
  <div i-ph-arrow-right-duotone op30 v-click="1" />
  <div v-click="1">The link lives on <span font-semibold>someone else's domain</span> <span op50>· stop paying, and it can stop working</span></div>

  <div i-ph-eye-duotone text-rose-600 text-3xl v-click="2" />
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div v-click="2">Your visitors' data <span font-semibold>leaves with the click</span> <span op50>· on a third-party platform</span></div>

  <div i-ph-coins-duotone text-amber-600 text-3xl v-click="3" />
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div v-click="3">Free plans are <span font-semibold>tiny</span> <span op50>· Bitly: 5 links and 2 QR codes a month, with ads</span></div>
</div>

<div op50 text-base mt-12 text-center v-click="4">
A printed QR code cannot be updated. A dead link on a flyer costs real money.
</div>

<!--
[0:20 · 45 s]

I'm a developer. I wanted short links **on my own domain**. Turns out lots of companies want the same.

Emails, posters, packaging: most links go through a **short link service**.

[click] **Someone else's domain**: prices change, you stop paying, links die.

[click] **Your data leaves**: who clicked, where, which device.

[click] **Tiny free plans**: Bitly gives 5 links, 2 QR codes a month, with ads.

[click] Real pain: **10,000 flyers**, one dead QR code, printing money lost.
-->

---
glow: right
---

# One install, your own link platform

<div grid="~ cols-3 gap-x-10 gap-y-10" mt-10 text-lg>
  <div v-click="1">
    <div i-ph-link-duotone text-blue-600 text-3xl />
    <div mt-3>Your domains</div>
    <div op50 text-base mt-1>custom slugs, passwords, schedules, visit limits</div>
  </div>
  <div v-click="2">
    <div i-ph-qr-code-duotone text-amber-600 text-3xl />
    <div mt-3>QR studio</div>
    <div op50 text-base mt-1>branded designs, readability check, PNG or SVG</div>
  </div>
  <div v-click="3">
    <div i-ph-git-fork-duotone text-purple-600 text-3xl />
    <div mt-3>Smart Routing</div>
    <div op50 text-base mt-1>rules by device or country, split tests, live preview</div>
  </div>
  <div v-click="4">
    <div i-ph-chart-line-up-duotone text-lime-600 text-3xl />
    <div mt-3>Private analytics</div>
    <div op50 text-base mt-1>visits and scans, no visitor profiles</div>
  </div>
  <div v-click="5">
    <div i-ph-users-three-duotone text-sky-600 text-3xl />
    <div mt-3>Teams</div>
    <div op50 text-base mt-1>workspaces, invites, Owner to Viewer roles</div>
  </div>
  <div v-click="6">
    <div i-ph-plugs-connected-duotone text-rose-600 text-3xl />
    <div mt-3>API and webhooks</div>
    <div op50 text-base mt-1>automate everything, signed events</div>
  </div>
</div>

<div op50 text-base mt-12 text-center v-click="7">
Docker image for AMD64 and ARM64. Running in minutes.
</div>

<!--
[1:05 · 35 s]

A complete link platform, **one Docker command**.

[click] **Your domains**: custom slug, password, dates, visit limits.

[click] **QR studio**: branded codes that still scan when printed small.

[click] **Smart Routing**: by device or country, A/B tests.

[click] **Analytics**, but no visitor profiles.

[click] **Teams**: workspaces, four roles.

[click] **API and webhooks**: plugs into their tools.

[click] Not an idea: **it runs today**.
-->

---
glow: right
ascii: false
---

# See it running

<div grid="~ cols-[max-content_1fr] gap-10 items-center" mt-6>

<div relative class="stage">
  <img src="/screens/home.png" alt="Openlink home with the Shorten box and recent links" class="shot shot-base" />
  <img src="/screens/links.png" alt="Links list with the detail panel open" class="shot" v-click="2" />
  <img src="/screens/qr.png" alt="QR code editor for a Wi-Fi code" class="shot" v-click="3" />
  <img src="/screens/link-pages.png" alt="Link page editor with live preview" class="shot" v-click="4" />
</div>

<div flex="~ col gap-6" text-lg>
  <div v-click="1">
    <div flex="~ gap-3 items-center"><div i-ph-lightning-duotone text-amber-600 text-2xl /> Paste, shorten</div>
    <div op50 text-base mt-1>one box, copied to the clipboard</div>
  </div>
  <div v-click="2">
    <div flex="~ gap-3 items-center"><div i-ph-link-duotone text-blue-600 text-2xl /> Every setting</div>
    <div op50 text-base mt-1>domain, UTM, schedule, password, routing</div>
  </div>
  <div v-click="3">
    <div flex="~ gap-3 items-center"><div i-ph-qr-code-duotone text-lime-600 text-2xl /> QR codes</div>
    <div op50 text-base mt-1>links, Wi-Fi, contacts</div>
  </div>
  <div v-click="4">
    <div flex="~ gap-3 items-center"><div i-ph-layout-duotone text-purple-600 text-2xl /> Link pages</div>
    <div op50 text-base mt-1>a public page of your links</div>
  </div>
</div>

</div>

<!--
[1:40 · 30 s]

Here's the real product. [One sentence per screen.]

[click] Paste, press Enter: **short link copied**.

[click] **Every setting in one panel**. Real workspace, 57 links.

[click] **QR codes**: links, Wi-Fi, contact cards.

[click] **Link pages**: all your links on one public page.

[If asked: real data, nothing mocked.]
-->

---
layout: center
glow: bottom
class: text-center
---

<div op50 text-sm tracking-widest uppercase mb-6>Global link management market, 2025</div>

<div text-8xl font-semibold tracking-tight text-rose-600>$0.5–1.2B</div>

<div text-3xl mt-6 v-click="1">growing <span text-rose-600>9 to 12%</span> a year</div>

<div op50 text-xl mt-10 v-click="2">
Even 1% of this market is about $5M a year.
</div>

<div op50 text-xs mt-14 v-click="3">
Estimates vary by analyst and scope: Credence Research, Data Horizzon, Insight Partners.
</div>

<!--
[2:10 · 35 s]

The market: **half a billion to 1.2 billion dollars** in 2025. Analysts disagree, so I give a range.

[click] Growing **9 to 12% a year**. Every company needs trackable links.

[click] We don't need all of it. **1% is about 5 million a year.**

[click] Sources at the bottom.
-->

---
layout: none
ascii: false
---

<div h-full flex="~ col">

<div flex-1 px-16 pt-14 pb-6 flex="~ col justify-center">
  <div op50 text-sm tracking-widest uppercase mb-4>Hosted SaaS, from the entry paid plan</div>
  <div flex="~ gap-4 wrap" text-lg>
    <div class="chip" p3 v-click="1">Bitly <span op50>· from ~$10 / mo</span></div>
    <div class="chip" p3 v-click="1">Rebrandly <span op50>· from ~$11 / mo</span></div>
    <div class="chip" p3 v-click="1">Dub <span op50>· from ~$27 / mo</span></div>
  </div>
  <div op50 text-base mt-4 v-click="2">Your links and your data sit on their servers.</div>
</div>

<div flex-1 px-16 pt-8 pb-14 flex="~ col justify-center" border="t gray-400/20">
  <div op50 text-sm tracking-widest uppercase mb-4>Openlink</div>
  <div grid="~ cols-3 gap-8" text-lg>
    <div v-click="3">
      <div i-ph-lock-key-duotone text-blue-600 text-3xl />
      <div mt-2>You own it</div>
      <div op50 text-base mt-1>your domains, your server, your data</div>
    </div>
    <div v-click="4">
      <div i-ph-eye-slash-duotone text-lime-600 text-3xl />
      <div mt-2>Private by design</div>
      <div op50 text-base mt-1>no visitor profiles, GDPR friendly</div>
    </div>
    <div v-click="5">
      <div i-ph-package-duotone text-amber-600 text-3xl />
      <div mt-2>Everything included</div>
      <div op50 text-base mt-1>routing, QR studio, teams, API, no feature walls</div>
    </div>
  </div>
</div>

</div>

<!--
[2:45 · 45 s]

Competitors: **Bitly, Rebrandly, Dub**.

[click] Roughly **10 to 30 dollars a month** to start.

[click] Same problem: **your data lives on their servers**.

[click] Openlink: **you own it**. Your domains, your server, your data.

[click] **Private by design**: no profiles, GDPR is easier.

[click] **Everything included**: nothing locked behind a pricier plan.

[If asked about Dub: also open source. Our edge is full self-hosting plus privacy.]
-->

---
glow: left
---

# Free to run, paid to relax

<div grid="~ cols-3 gap-10" mt-12>
  <div v-click="1">
    <div class="chip" p2><div i-ph-hard-drives-duotone text-lime-600 /> Community</div>
    <div text-4xl font-semibold mt-5>Free</div>
    <div op50 text-base mt-3>Self-hosted, MIT licence. Brings users, stars and trust.</div>
  </div>
  <div v-click="2">
    <div class="chip" p2><div i-ph-cloud-duotone text-blue-600 /> Cloud</div>
    <div text-4xl font-semibold mt-5>from €9 <span text-xl op50>/ mo</span></div>
    <div op50 text-base mt-3>We host, update and back up. Most revenue comes from here.</div>
  </div>
  <div v-click="3">
    <div class="chip" p2><div i-ph-buildings-duotone text-purple-600 /> Business</div>
    <div text-4xl font-semibold mt-5>Custom</div>
    <div op50 text-base mt-3>Support contract, SLA, help with installation and migration.</div>
  </div>
</div>

<div op50 text-base mt-14 text-center v-click="4">
Open core: the free version is the best advertisement for the paid one.
</div>

<!--
[3:30 · 40 s]

**Open core**, three levels.

[click] **Community**: free, MIT. Costs us nothing, brings users and trust.

[click] **Cloud**, from €9: we host, update, back up. People like self-hosting, not maintaining servers. **Main revenue.**

[click] **Business**: support contract, SLA, migration help.

[click] The free version is **the best ad for the paid one**. Prices are targets.
-->

---
glow: right
---

# Our first 500 customers

<div grid="~ cols-[max-content_min-content_auto] gap-x-5 gap-y-8 items-center" mt-12 text-xl>
  <div i-ph-github-logo-duotone text-purple-600 text-3xl v-click="1" />
  <div i-ph-arrow-right-duotone op30 v-click="1" />
  <div v-click="1"><span font-semibold>Developers and self-hosters</span> <span op50>· GitHub, Docker one-liner, r/selfhosted, Product Hunt</span></div>

  <div i-ph-magnifying-glass-duotone text-blue-600 text-3xl v-click="2" />
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div v-click="2"><span font-semibold>People searching for an alternative</span> <span op50>· "Bitly alternative" articles, comparison pages, CSV import</span></div>

  <div i-ph-handshake-duotone text-amber-600 text-3xl v-click="3" />
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div v-click="3"><span font-semibold>Agencies and small teams</span> <span op50>· one workspace per client, their own domain on every link</span></div>
</div>

<div op50 text-base mt-12 text-center v-click="4">
Free users first, paying customers second.
</div>

<!--
[4:10 · 40 s]

We go **where customers already are**.

[click] **Developers**: GitHub, Reddit, Product Hunt. Good docs are our first marketing.

[click] People searching **"Bitly alternative"**: comparison articles, CSV import.

[click] **Agencies**: one workspace per client, their own domain. A natural reason to pay.

[click] Free users first, then paying ones. Goal: **500 paying customers in year one**.
-->

---
layout: none
ascii: false
---

<div h-full grid="~ cols-2 gap-12" px-16 py-14 items-center>

<div>
  <div op50 text-sm tracking-widest uppercase mb-3>Seed money</div>
  <div text-6xl font-semibold tracking-tight>€1,000,000</div>

  <div mt-10 flex="~ col gap-5" text-lg>
    <div v-click="1">
      <div flex="~ justify-between"><span>Marketing and community</span><span op50>40%</span></div>
      <div mt-2 h-2 rounded bg-amber-600 class="grow-x" style="width:40%" />
    </div>
    <div v-click="2">
      <div flex="~ justify-between"><span>Product and engineering</span><span op50>25%</span></div>
      <div mt-2 h-2 rounded bg-blue-600 class="grow-x" style="width:25%" />
    </div>
    <div v-click="3">
      <div flex="~ justify-between"><span>Cloud, security, support</span><span op50>15%</span></div>
      <div mt-2 h-2 rounded bg-lime-600 class="grow-x" style="width:15%" />
    </div>
    <div v-click="4">
      <div flex="~ justify-between"><span text-rose-600 font-semibold>Rebrand and trademark</span><span op50>10%</span></div>
      <div mt-2 h-2 rounded bg-rose-600 class="grow-x" style="width:10%" />
    </div>
    <div v-click="5">
      <div flex="~ justify-between"><span>Legal and reserve</span><span op50>10%</span></div>
      <div mt-2 h-2 rounded bg-purple-600 class="grow-x" style="width:10%" />
    </div>
  </div>
</div>

<div v-click="4">
  <div i-ph-trademark-registered-duotone text-rose-600 text-4xl class="stamp-in" />
  <div text-3xl mt-4 leading-snug>The name <span text-rose-600>Openlink</span> is already taken. A rebrand is necessary.</div>
  <div op50 text-base mt-4 leading-relaxed>
    OpenLink Financial (trading software, since 1992) and OpenLink Software (data connectivity) hold trademarks under the same name.
  </div>
  <div mt-6 flex="~ col gap-3" text-base>
    <div flex="~ gap-3 items-center" v-click="6"><div i-ph-seal-check-duotone text-lime-600 text-xl /> New name, cleared in every market</div>
    <div flex="~ gap-3 items-center" v-click="6"><div i-ph-tag-duotone text-blue-600 text-xl /> Trademark and domains</div>
    <div flex="~ gap-3 items-center" v-click="6"><div i-ph-megaphone-duotone text-amber-600 text-xl /> Visual identity, before we scale</div>
  </div>
</div>

</div>

<!--
[4:50 · 60 s]

What do we do with **one million**? The product is built, so the money goes to **making it known**.

[click] **40% marketing** and community. This is where we win or lose.

[click] **25% product**: small team, integrations.

[click] **15% cloud**, security, support.

[click] **10%, 100,000 euros: a new name.** Remember the start? "Openlink" is taken: **OpenLink Financial**, trading software since 1992, and **OpenLink Software**. Both hold trademarks. Hard to find on Google, too.

[click] Last **10%**: legal and reserve.

[click] A plan, not a problem: cleared name, trademark, domains, identity. **Now, while it's cheap.**
-->

---
glow: top
---

# Five years, one number to watch

<div grid="~ cols-[1.2fr_1fr] gap-14 items-end" mt-8>

<div>
  <div op50 text-sm tracking-widest uppercase mb-4>Paying workspaces (target)</div>
  <div flex="~ gap-5 items-end" style="height:260px">
    <div flex="~ col items-center gap-2" v-click="1"><span op50 text-sm>500</span><div w-14 rounded-t bg-blue-600 class="grow-y" style="height:6px" /><span text-sm>Y1</span></div>
    <div flex="~ col items-center gap-2" v-click="2"><span op50 text-sm>2,000</span><div w-14 rounded-t bg-blue-600 class="grow-y" style="height:20px" /><span text-sm>Y2</span></div>
    <div flex="~ col items-center gap-2" v-click="3"><span op50 text-sm>5,000</span><div w-14 rounded-t bg-blue-600 class="grow-y" style="height:50px" /><span text-sm>Y3</span></div>
    <div flex="~ col items-center gap-2" v-click="4"><span op50 text-sm>10,000</span><div w-14 rounded-t bg-blue-600 class="grow-y" style="height:100px" /><span text-sm>Y4</span></div>
    <div flex="~ col items-center gap-2" v-click="5"><span text-rose-600 font-semibold text-sm>20,000</span><div w-14 rounded-t bg-rose-600 class="grow-y" style="height:200px" /><span text-sm>Y5</span></div>
  </div>
  <div op50 text-sm mt-4 v-click="5">About €3.6M a year at €15 a month on average</div>
</div>

<div flex="~ col gap-7" text-lg>
  <div v-click="6">
    <div flex="~ gap-3 items-center"><div i-ph-flag-duotone text-blue-600 text-2xl /> Europe first</div>
    <div op50 text-base mt-1>privacy and data sovereignty are the argument, then the US</div>
  </div>
  <div v-click="7">
    <div flex="~ gap-3 items-center"><div i-ph-warning-duotone text-rose-600 text-2xl /> Risks</div>
    <div op50 text-base mt-1>big incumbents, other open source tools, abuse of short links by spammers</div>
  </div>
  <div v-click="8">
    <div flex="~ gap-3 items-center"><div i-ph-shield-check-duotone text-lime-600 text-2xl /> Our answer</div>
    <div op50 text-base mt-1>niche first, link health checks, abuse controls, a lean team</div>
  </div>
</div>

</div>

<!--
[5:50 · 55 s]

Five years, **one number**: paying workspaces.

[click] Year 1: **500**.

[click] Year 2: **2,000**.

[click] Year 3: **5,000**.

[click] Year 4: **10,000**.

[click] Year 5: **20,000**. At €15 a month, **3.6 million a year**. Still under 1% of the market. Targets, not promises.

[click] **Europe first**: privacy sells here. Then the US.

[click] **Risks**: big players cut prices, other open source tools, spammers.

[click] **Our answer**: niche first, link health checks, abuse controls, lean team.
-->

---
layout: thanks
glow: top
---

<div text-sm op50 tracking-widest uppercase mb-4>The pitch</div>

<div text-4xl leading-snug>
A market that <span text-rose-600>already pays</span>.<br>
A product that <span text-rose-600>already runs</span>.<br>
A clear plan for <span text-rose-600>€1M</span>.
</div>

<div op50 text-xl mt-8 v-click="1">
Own your links. Back us, and we will make them last.
</div>

<div mt-10 flex="~ gap-2 wrap" v-click="2">
  <div class="chip"><div i-ph-question-duotone text-blue-600 /> Questions</div>
</div>

<!--
[6:45 · 60 s, finish before 7:45]

Why invest? Three reasons, on screen:

- The market **already pays**.
- The product **already runs**, with more features than many paid tools.
- A **clear plan**: team, cloud offer, new name.

[click] Links are everywhere. People should own them. **Back us, and we'll make them last.**

[click] Thank you. **Any questions?**

[Short on time: skip the risks on the previous slide. Extra time: 30-second live demo.]
-->
