---
theme: default
title: "Déployer une API à différentes échelles : point d'avancement"
slug: fyc-seance-3
event: FYC · Séance 3
date: 2026-12-04
lang: fr
description: "Point d'avancement du cours FYC : découpage des modules, contenu écrit et QCM terminés, TP versionnés par tag, vidéos des modules 1 et 2, et la plateforme d'attente fyc.rchrdkvcs.dev."
status: draft
tags:
  - cloud
  - formation
  - infrastructure
  - web
links: {}
template: conference
highlighter: shiki
css: unocss
colorSchema: light
transition: fade-out
mdc: true
fonts:
  sans: Geist
  mono: Geist Mono
  provider: none
layout: cover
glowSeed: fyc-seance-3
duration: 10min
timer: countdown
---

<div class="chip eyebrow" mb-8><div i-pixelarticons-flag text-accent /> FYC · Séance 3 · Point d'avancement</div>

# Déployer une API<br><span text-accent>à différentes échelles</span>

<div text-muted text-xl mt-6>
Une même API, du poste local au déploiement automatisé.
</div>

<div mt-12 flex="~ gap-10 items-end">
  <div>
    <div class="font-dots" text-6xl leading-none>85%</div>
    <div text-muted text-sm mt-2>d'avancement global</div>
  </div>
  <div text-muted text-sm pb-1>Richard · Lucas · Nicolas</div>
</div>

<!--
Bonjour. On fait le point sur l'avancement du cours : rapidement le
contexte, le découpage, puis ce qui est déjà produit et la plateforme
qu'on utilise en attendant Moodle.
-->

---
glow: right
---

<div class="eyebrow">Contexte</div>

# Une API, quatre échelles

<div text-muted text-lg mt-3>
Cours en ligne ESGI, ~13 h. Une seule API AdonisJS + PostgreSQL, déployée quatre fois.<br>
Le code ne change pas : seule l'infrastructure change.
</div>

<div grid="~ cols-[1fr_auto_1fr_auto_1fr_auto_1fr] gap-4 items-center" mt-14>
  <div class="panel" p-5 v-click="1">
    <div i-pixelarticons-laptop text-3xl text-accent />
    <div class="eyebrow" mt-4>Module 1</div>
    <div text-lg font-medium mt-1>1 poste</div>
    <div text-muted text-sm mt-1>Docker, Compose</div>
  </div>
  <div i-pixelarticons-arrow-right text-muted v-click="2" />
  <div class="panel" p-5 v-click="2">
    <div i-pixelarticons-server text-3xl text-accent />
    <div class="eyebrow" mt-4>Module 2</div>
    <div text-lg font-medium mt-1>1 serveur</div>
    <div text-muted text-sm mt-1>VPS, Nginx, TLS</div>
  </div>
  <div i-pixelarticons-arrow-right text-muted v-click="3" />
  <div class="panel" p-5 v-click="3">
    <div i-pixelarticons-cloud-server text-3xl text-accent />
    <div class="eyebrow" mt-4>Module 3</div>
    <div text-lg font-medium mt-1>1 cluster</div>
    <div text-muted text-sm mt-1>Kubernetes sur k3d</div>
  </div>
  <div i-pixelarticons-arrow-right text-muted v-click="4" />
  <div class="panel" p-5 v-click="4">
    <div i-pixelarticons-git-branch text-3xl text-accent />
    <div class="eyebrow" mt-4>Module 4</div>
    <div text-lg font-medium mt-1>GitOps</div>
    <div text-muted text-sm mt-1>Argo CD</div>
  </div>
</div>

<!--
Le principe ne change pas depuis la séance 2 : une API simple, un CRUD de
tweets avec des sondes /health et /ready, qu'on déploie à quatre échelles.
Chaque étape montre ses limites, ce qui motive l'étape suivante.
-->

---
glow: left
---

<div class="eyebrow">Découpage</div>

# 4 modules × 3 chapitres

<div flex="~ gap-2 wrap" mt-4 text-sm>
  <div class="chip"><div i-pixelarticons-article text-accent /> 1 texte ~2,5 pages</div>
  <div class="chip"><div i-pixelarticons-video text-accent /> 1 vidéo 5 à 8 min</div>
  <div class="chip"><div i-pixelarticons-checkbox text-accent /> 1 quiz de 5 QCM</div>
  <span text-muted self-center ml-1>par chapitre</span>
</div>

<div grid="~ cols-4 gap-3" mt-6 text-sm>
  <div class="panel" p-4 v-click>
    <div class="eyebrow">M1 · 1 poste</div>
    <div font-medium mt-1 mb-3>Conteneuriser l'API</div>
    <div flex="~ col gap-1.5" text-muted>
      <div><span font-mono text-accent>1.1</span> Du serveur au conteneur</div>
      <div><span font-mono text-accent>1.2</span> Construire l'image</div>
      <div><span font-mono text-accent>1.3</span> Lancer la stack</div>
      <div mt-1 text-ink><span font-mono>TP1</span> Stack locale</div>
    </div>
  </div>
  <div class="panel" p-4 v-click>
    <div class="eyebrow">M2 · 1 serveur</div>
    <div font-medium mt-1 mb-3>Mettre en ligne</div>
    <div flex="~ col gap-1.5" text-muted>
      <div><span font-mono text-accent>2.1</span> Publier l'image</div>
      <div><span font-mono text-accent>2.2</span> Déployer sur un VPS</div>
      <div><span font-mono text-accent>2.3</span> Limites d'une machine</div>
      <div mt-1 text-ink><span font-mono>TP2</span> VPS</div>
    </div>
  </div>
  <div class="panel" p-4 v-click>
    <div class="eyebrow">M3 · 1 cluster</div>
    <div font-medium mt-1 mb-3>Passer à l'échelle</div>
    <div flex="~ col gap-1.5" text-muted>
      <div><span font-mono text-accent>3.1</span> État désiré</div>
      <div><span font-mono text-accent>3.2</span> Déployer sur k3d</div>
      <div><span font-mono text-accent>3.3</span> Résister et scaler</div>
      <div mt-1 text-ink><span font-mono>TP3</span> Kubernetes local</div>
    </div>
  </div>
  <div class="panel" p-4 v-click>
    <div class="eyebrow">M4 · GitOps</div>
    <div font-medium mt-1 mb-3>Automatiser</div>
    <div flex="~ col gap-1.5" text-muted>
      <div><span font-mono text-accent>4.1</span> Git, source de vérité</div>
      <div><span font-mono text-accent>4.2</span> Déployer avec Argo CD</div>
      <div><span font-mono text-accent>4.3</span> Cas pratique</div>
      <div mt-1 text-ink><span font-mono>TP4</span> GitOps</div>
    </div>
  </div>
</div>

<div grid="~ cols-2 gap-3" mt-3 text-sm v-click>
  <div class="panel-paper" px-4 py-3 flex="~ gap-3 items-center">
    <div i-pixelarticons-flag text-accent text-lg />
    <span><b font-medium>Avant</b> <span text-muted>· présentation, prérequis, test de positionnement</span></span>
  </div>
  <div class="panel-paper" px-4 py-3 flex="~ gap-3 items-center">
    <div i-pixelarticons-trophy text-accent text-lg />
    <span><b font-medium>Après</b> <span text-muted>· correction du cas pratique, pour aller plus loin, test final</span></span>
  </div>
</div>

<!--
Le plan V2 validé en novembre : 12 chapitres, chacun avec son texte, sa
vidéo et son quiz. Un TP par module, un cas pratique final avec sa
correction vidéo, et un test de positionnement au début et un test final
à la fin.
-->

---
glow: top
---

<div class="eyebrow">Avancement global</div>

<div grid="~ cols-[auto_1fr] gap-16 items-center" mt-8>
  <div>
    <div class="font-dots" text-9xl leading-none>85%</div>
    <div class="bar bar-lg" w-80 mt-6><div class="grow-x" style="width: 85%" v-click="5" /></div>
    <div text-muted text-sm mt-3>moyenne des quatre lots</div>
  </div>

  <div flex="~ col gap-7" text-lg>
    <div v-click="1">
      <div flex="~ justify-between items-baseline"><span flex="~ gap-3 items-center"><div i-pixelarticons-article text-accent /> Contenu écrit</span><span font-mono text-sm text-muted>21 / 21 pages</span></div>
      <div class="bar" mt-2><div class="grow-x" style="width: 100%" /></div>
    </div>
    <div v-click="2">
      <div flex="~ justify-between items-baseline"><span flex="~ gap-3 items-center"><div i-pixelarticons-checkbox text-accent /> QCM</span><span font-mono text-sm text-muted>103 / 103 questions</span></div>
      <div class="bar" mt-2><div class="grow-x" style="width: 100%" /></div>
    </div>
    <div v-click="3">
      <div flex="~ justify-between items-baseline"><span flex="~ gap-3 items-center"><div i-pixelarticons-terminal text-accent /> TP et dépôt</span><span font-mono text-sm text-muted>4 TP · 13 tags</span></div>
      <div class="bar" mt-2><div class="grow-x" style="width: 100%" /></div>
    </div>
    <div v-click="4">
      <div flex="~ justify-between items-baseline"><span flex="~ gap-3 items-center"><div i-pixelarticons-video text-accent /> Vidéos</span><span font-mono text-sm text-muted>6 / 16 vidéos</span></div>
      <div class="bar" mt-2><div class="grow-x" style="width: 38%" /></div>
    </div>
  </div>
</div>

<!--
Le chiffre global : 85 %, la moyenne des quatre lots.

Tout l'écrit est terminé, les QCM aussi, les TP et le dépôt sont prêts
jusqu'au corrigé du cas pratique. Il reste les vidéos : 6 sur 16, celles
des modules 1 et 2.
-->

---
glow: right
---

<div class="eyebrow">Terminé · contenu écrit</div>

# Tout le texte est écrit

<div grid="~ cols-4 gap-3" mt-10>
  <div class="panel" p-5 v-click>
    <div class="font-dots" text-5xl leading-none>21</div>
    <div text-muted text-sm mt-3>pages de cours</div>
  </div>
  <div class="panel" p-5 v-click>
    <div class="font-dots" text-5xl leading-none>~50</div>
    <div text-muted text-sm mt-3>pages A4 équivalentes<br>(~200 000 signes)</div>
  </div>
  <div class="panel" p-5 v-click>
    <div class="font-dots" text-5xl leading-none>13</div>
    <div text-muted text-sm mt-3>quiz avec corrigé<br>et explications</div>
  </div>
  <div class="panel" p-5 v-click>
    <div class="font-dots" text-5xl leading-none>103</div>
    <div text-muted text-sm mt-3>questions de QCM</div>
  </div>
</div>

<div grid="~ cols-2 gap-12" mt-10 text-base>
  <div v-click>
    <div class="eyebrow" mb-3>Les pages</div>
    <div flex="~ gap-2 wrap" text-sm>
      <div class="chip">12 chapitres</div>
      <div class="chip">4 TP</div>
      <div class="chip">cas pratique</div>
      <div class="chip">correction</div>
      <div class="chip">présentation</div>
      <div class="chip">prérequis</div>
      <div class="chip">pour aller plus loin</div>
    </div>
  </div>
  <div v-click>
    <div class="eyebrow" mb-3>Les QCM</div>
    <div flex="~ col gap-2" text-muted>
      <div><span font-mono text-ink>8</span> test de positionnement</div>
      <div><span font-mono text-ink>55</span> quiz de chapitre (11 × 5)</div>
      <div><span font-mono text-ink>40</span> test final (10 par module)</div>
    </div>
  </div>
</div>

<!--
Tout le contenu écrit des quatre modules est rédigé : les 12 chapitres,
les 4 TP, le cas pratique et sa correction, l'intro et la conclusion.

Côté évaluation : 103 questions, chacune avec la bonne réponse et une
explication affichée après validation.
-->

---
glow: left
---

<div class="eyebrow">Terminé · travaux pratiques</div>

# Un dépôt, un tag par chapitre

<div grid="~ cols-[1fr_1fr] gap-10" mt-8>
  <div>
    <figure class="term corners-pixel" m-0 text-sm v-click>
      <div flex="~ gap-2 items-center" px-4 py-3 border-b="1 white/10">
        <span class="size-2.5 bg-white/20" />
        <span class="size-2.5 bg-white/20" />
        <span class="size-2.5 bg-white/20" />
        <span class="term-muted" text-xs ml-2>github.com/rchrdkvcs/demo-fyc-api</span>
      </div>
      <div p-5 flex="~ col gap-2" leading-relaxed>
        <div><span class="term-muted"># repartir du début du chapitre 2.2</span></div>
        <div><span class="term-accent">$</span> git checkout 2.2</div>
        <div><span class="term-accent">$</span> docker compose up -d</div>
        <div class="term-success" flex="~ gap-2 items-center" mt-2><div i-pixelarticons-check /> /ready → 200</div>
      </div>
    </figure>
    <div flex="~ gap-1.5 wrap" mt-5 text-xs font-mono v-click>
      <div class="chip">0.1</div>
      <div class="chip chip-accent">1.1</div><div class="chip chip-accent">1.2</div><div class="chip chip-accent">1.3</div>
      <div class="chip chip-accent">2.1</div><div class="chip chip-accent">2.2</div><div class="chip chip-accent">2.3</div>
      <div class="chip chip-accent">3.1</div><div class="chip chip-accent">3.2</div><div class="chip chip-accent">3.3</div>
      <div class="chip chip-accent">4.1</div><div class="chip chip-accent">4.2</div><div class="chip chip-accent">4.3</div>
    </div>
  </div>

  <div flex="~ col gap-4" text-base>
    <div flex="~ gap-4 items-baseline" v-click><span class="chip" font-mono text-xs>1.3</span><div><b font-medium>TP1</b> <span text-muted>· lancer la stack, prouver la persistance</span></div></div>
    <div flex="~ gap-4 items-baseline" v-click><span class="chip" font-mono text-xs>2.2</span><div><b font-medium>TP2</b> <span text-muted>· déployer sur un VPS, provoquer des pannes</span></div></div>
    <div flex="~ gap-4 items-baseline" v-click><span class="chip" font-mono text-xs>3.3</span><div><b font-medium>TP3</b> <span text-muted>· tuer un Pod, déclencher le HPA</span></div></div>
    <div flex="~ gap-4 items-baseline" v-click><span class="chip" font-mono text-xs>4.2</span><div><b font-medium>TP4</b> <span text-muted>· sync Argo CD, corriger une dérive</span></div></div>
    <div flex="~ gap-4 items-baseline" v-click><span class="chip chip-accent" font-mono text-xs>4.3</span><div><b font-medium>Cas pratique</b> <span text-muted>· livrer <code>/version</code> uniquement via Git</span></div></div>
  </div>
</div>

<!--
Les TP s'appuient sur un vrai dépôt GitHub, versionné par tag : un tag par
chapitre, de 0.1 à 4.3. Un apprenant qui décroche repart du checkpoint
suivant avec un simple git checkout.

Chaque TP pointe sur son tag de départ, et le tag 4.3 est le corrigé du
cas pratique. Le code est terminé jusqu'au bout.
-->

---
glow: bottom
---

<div class="eyebrow">Terminé · vidéos des modules 1 et 2</div>

# ~45 min de vidéo en ligne

<div grid="~ cols-[1fr_auto] gap-12 items-start" mt-8>
  <div grid="~ cols-2 gap-3" text-base>
    <div class="panel" px-4 py-3 flex="~ gap-3 items-center" v-click><span font-mono text-accent text-sm>1.1</span> Du serveur au conteneur</div>
    <div class="panel" px-4 py-3 flex="~ gap-3 items-center" v-click><span font-mono text-accent text-sm>2.1</span> Publier l'image</div>
    <div class="panel" px-4 py-3 flex="~ gap-3 items-center" v-after><span font-mono text-accent text-sm>1.2</span> Construire l'image</div>
    <div class="panel" px-4 py-3 flex="~ gap-3 items-center" v-after><span font-mono text-accent text-sm>2.2</span> Déployer sur un VPS</div>
    <div class="panel" px-4 py-3 flex="~ gap-3 items-center" v-after><span font-mono text-accent text-sm>1.3</span> Lancer la stack avec Compose</div>
    <div class="panel" px-4 py-3 flex="~ gap-3 items-center" v-after><span font-mono text-accent text-sm>2.3</span> Les limites d'une machine</div>
  </div>

  <div flex="~ col gap-5" text-base w-72 v-click>
    <div flex="~ gap-3 items-start"><div i-pixelarticons-video text-accent text-xl flex-none mt-0.5 /><div>Motion et screencasts<div text-muted text-sm>scènes en code, démos rejouées sur le vrai dépôt</div></div></div>
    <div flex="~ gap-3 items-start"><div i-pixelarticons-subtitles text-accent text-xl flex-none mt-0.5 /><div>Sous-titres français<div text-muted text-sm>générés depuis le script de la voix off</div></div></div>
    <div flex="~ gap-3 items-start"><div i-pixelarticons-hourglass text-muted text-xl flex-none mt-0.5 /><div>Reste 10 vidéos<div text-muted text-sm>modules 3 et 4, intro, correction, conclusion</div></div></div>
  </div>
</div>

<!--
Les six vidéos des modules 1 et 2 sont montées, sous-titrées et en ligne :
environ 45 minutes au total.

Les visuels sont du code, et les démos sont rejouées automatiquement sur
le dépôt : si le code change, on relance le rendu.

Il reste dix vidéos, dont les scripts des modules 3 et 4 sont prêts.
-->

---
glow: right
---

<div class="eyebrow">En attendant Moodle</div>

# fyc.rchrdkvcs.dev

<div grid="~ cols-[1fr_17rem] gap-10 items-start" mt-6>
  <div relative v-click>
    <img src="/screens/lecon.png" alt="Page du chapitre 1.1 sur la plateforme, avec la vidéo sous-titrée et le sommaire du cours" class="shot" w-full />
  </div>

  <div flex="~ col gap-5" text-base>
    <div flex="~ gap-3 items-start" v-click><div i-pixelarticons-book-open text-accent text-xl flex-none mt-0.5 /><div>Tout le cours au même endroit<div text-muted text-sm>21 pages, quiz corrigés, progression</div></div></div>
    <div flex="~ gap-3 items-start" v-click><div i-pixelarticons-cloud-upload text-accent text-xl flex-none mt-0.5 /><div>Vidéos sur un bucket S3<div text-muted text-sm>Cloudflare R2 · sous-titres <code>.srt</code> / <code>.vtt</code></div></div></div>
    <div flex="~ gap-3 items-start" v-click><div i-pixelarticons-script-text text-accent text-xl flex-none mt-0.5 /><div>Contenu en Markdown<div text-muted text-sm>les mêmes fichiers serviront à l'import Moodle</div></div></div>
    <div flex="~ gap-3 items-start" v-click><div i-pixelarticons-reload text-muted text-xl flex-none mt-0.5 /><div>Solution d'attente<div text-muted text-sm>jusqu'à la plateforme Moodle finale</div></div></div>
  </div>
</div>

<!--
Pour rassembler le contenu sans attendre Moodle, on a monté une plateforme
temporaire : fyc.rchrdkvcs.dev.

Les vidéos sont stockées sur un bucket compatible S3, avec les sous-titres
en .srt et en .vtt. Les quiz sont corrigés directement dans la page.

C'est une solution d'attente : à la livraison de Moodle, on y importe le
même contenu.
-->

---
layout: center
glow: top
class: text-center
---

<div class="eyebrow" mb-6>Prochaines étapes</div>

<div flex="~ gap-3 justify-center wrap" text-lg>
  <div class="chip" px-4 py-2 v-click><div i-pixelarticons-video text-accent /> 10 vidéos restantes</div>
  <div class="chip" px-4 py-2 v-click><div i-pixelarticons-upload text-accent /> Import sur Moodle</div>
  <div class="chip" px-4 py-2 v-click><div i-pixelarticons-check text-accent /> Relecture et anti-plagiat</div>
</div>

<h1 mt-16 text-6xl v-click>Merci</h1>
<div text-muted text-lg mt-4 v-after>Place à la démo de la plateforme.</div>

<!--
Ce qui reste : les dix vidéos, l'import sur Moodle quand la plateforme
finale est prête, puis la relecture et le rapport anti-plagiat.

On passe sur fyc.rchrdkvcs.dev pour une démo rapide.
-->
