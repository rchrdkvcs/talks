---
theme: default
title: "Openlink: own your links"
slug: openlink
event: Business English · Create Your Own Start-Up
date: 2026-12-02
lang: en
description: Investor pitch for Openlink, a self-hosted short link and QR code platform, with a €1M seed plan that includes a rebrand away from a crowded name.
status: draft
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

Good morning everyone. Imagine you are investors and I have 1 million euros in
seed money to ask you for.

My start-up is called Openlink. It is a platform to create short links and QR
codes, with one big difference: you run it on your own domain, with your own
data.

A quick word on the name: today it is called Openlink, but I will explain
later why we plan to change it. Keep that in mind, it is part of the plan.

[Say it slowly, smile, make eye contact. Do not read the slide.]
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

Where does the idea come from? I am a developer, and I like building my own
tools. I wanted short links on my own domain, without giving my data to anyone.
So I built it, and I realised that many people and companies need the same thing.

Think about every link you share: in an email, on a poster, on a product
package. Most of them go through a short link service.

[click] First, the link lives on someone else's domain. If the company changes
its prices, or you stop paying, your links can stop working.

[click] Second, your visitors' data leaves with the click. Who clicked, where,
on what device: it all goes to a third-party platform.

[click] Third, the free plans are tiny. For example, Bitly's free plan allows
only 5 links and 2 QR codes per month, and it shows ads.

[click] And here is the real pain: a QR code printed on 10,000 flyers cannot be
changed. If that link dies, the money spent on printing is lost. That is why
people and companies are ready to pay for a reliable solution.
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

So what is Openlink? It is a complete link management platform that you
install with one Docker command.

[click] You connect your own domains, and you control each link: custom slug,
password, start and end dates, visit limits.

[click] A QR studio to design branded codes, with a readability check so that
the code still scans when it is printed small.

[click] Smart Routing: send a visitor to a different page depending on rules,
or split traffic for A/B tests, with a preview before saving.

[click] Analytics that count visits and scans, but never build a profile of the
visitor. That is a strong point for privacy.

[click] Teams: workspaces, invitations and four roles, from Owner to Viewer.

[click] And an API with signed webhooks, so a company can plug it into its own
tools.

[click] The product already exists and is published as a Docker image. It is
not just an idea: it is running today.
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

Let me show you the real product, running today. [Keep it fast: one sentence
per screen.]

[click] The home screen: paste a long URL, press Enter, and the short link is
already in your clipboard.

[click] The links view: each link has its own domain, UTM parameters, schedule,
password and routing rules, all in one side panel. Here you can see a workspace
with 57 links.

[click] QR codes: for short links, but also for Wi-Fi access and contact cards.

[click] And link pages: a simple public page that groups several links, with a
live preview.

[If a question comes: the data on screen is a real workspace, nothing is mocked.]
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

Let us look at the market. Depending on the research firm, the URL shortener
and link management market was worth between 500 million and 1.2 billion
dollars in 2025. Analysts disagree because they do not count the same things,
so I use a range, not one number.

[click] Most forecasts agree on one thing: it grows around 9 to 12 percent
every year, because every company needs trackable links and QR codes.

[click] We do not need the whole market. Even 1 percent of it is about 5
million dollars a year.

[click] Sources are at the bottom of the slide: Credence Research, Data
Horizzon and The Insight Partners.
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

Who are our competitors? The big names are Bitly, Rebrandly and Dub.

[click] Their entry paid plans cost roughly 10 to 30 dollars a month. Prices
change often, so these are approximate.

[click] They all have one thing in common: your links and your data live on
their servers.

[click] Openlink is different in three ways. First, you own it: your domains,
your server, your data.

[click] Second, it is private by design. We do not build visitor profiles, which
makes it easier to respect European privacy rules.

[click] Third, everything is included. Routing, QR studio, teams, API: no
feature locked behind a more expensive plan.

[Honest note, say it if asked: Dub is also open source, so our edge is the
full-featured self-hosted setup plus privacy, not "open source" alone.
Check Dub's current self-hosting limits before the talk.]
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

How do we make money? With an open core model, with three levels.

[click] Community: free, self-hosted, under the MIT licence. It costs us
nothing to distribute, and it brings users, GitHub stars and trust.

[click] Cloud: we host everything, we update it, we back it up. From 9 euros a
month, which is cheaper than most competitors. Many people love the idea of
self-hosting but do not want to maintain a server. They will pay for us to do it.

[click] Business: a support contract, a service level agreement, and help with
installation and migration for bigger companies.

[click] The free version is our best advertisement for the paid one. Prices
here are our targets, to be tested with the first customers.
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

How do we find our first customers? We go where they already are.

[click] First, developers and self-hosters. They discover tools on GitHub,
Reddit and Product Hunt. A Docker one-liner and good documentation are our
first marketing tools.

[click] Second, people who search for an alternative to Bitly. We write
comparison articles and offer a CSV import, so switching is easy.

[click] Third, agencies and small teams. One workspace per client, and each
client gets their own domain on every link. That is a natural reason to pay.

[click] The logic is simple: free users first, who talk about us, then paying
customers. Our target is 500 paying customers in the first year.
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

Now, what do we do with the 1 million euros?

The product is already built and running. So most of the money does not go to
development: it goes to making Openlink known.

[click] 40 percent goes to marketing and community: content, comparison
articles, events and open source sponsorship. This is where we win or lose.

[click] 25 percent keeps the product moving: a small team to improve it and
add integrations.

[click] 15 percent goes to cloud infrastructure, security and customer support.

[click] And 10 percent, 100,000 euros, goes to something many start-ups do too
late: changing our name. As I said at the beginning, "Openlink" is already used
by other companies. OpenLink Financial has sold trading software since 1992,
and OpenLink Software sells data connectivity tools. Both own trademarks on that
name. It also makes us hard to find on Google. So a rebrand is necessary.

[click] Last 10 percent: legal costs and a reserve for the unexpected.

[click] The rebrand is a plan, not a problem: a new name cleared in every
market, a trademark and matching domains, and a visual identity. We do it
now, while we are small and the cost of changing is low, before we scale.

[Percentages are a proposal: adjust once you decide the real plan.]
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

Where do we see the company in five years?

[click] After year one, 500 paying workspaces.

[click] 2,000 after year two.

[click] 5,000 after year three.

[click] 10,000 after year four.

[click] And 20,000 at year five. At an average of 15 euros a month, that is
around 3.6 million euros of yearly revenue, which is still less than 1 percent
of the market. These are targets, not promises.

[click] International: we start in Europe. Privacy and data sovereignty are
strong arguments here. Then we go to the US with the cloud offer.

[click] The risks are real. Big competitors can lower their prices. Other open
source tools exist. And short links can be abused by spammers and phishers.

[click] Our answer: we start with a niche, we already check destination health
on links, we put abuse controls in place, and we keep the team small to stay
flexible.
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

To conclude: why should you invest?

First, the market already pays: millions of people and companies use short
links and QR codes, and they pay for it every month.

Second, the product already runs. It is published, it works, and it has more
features than many paid tools.

Third, the plan is clear. With 1 million euros, we build the team, launch the
cloud offer, and we fix our name before it becomes a problem.

[click] Links are everywhere, and people deserve to own them. If you back us,
we will make them last.

[click] Thank you for your attention. I am happy to answer your questions.

[If you have extra time: show the dashboard live for 30 seconds. If you are
short on time, skip the second half of the risks slide.]
-->
