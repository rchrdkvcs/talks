---
theme: default
title: "Déployer une API à différentes échelles : point à 50 %"
slug: fyc-seance-3
event: FYC · Séance 3
date: 2026-12-04
lang: fr
description: "Point d'étape à mi-parcours du cours FYC : plan V2, modules 1 et 2 livrés sur Moodle, évaluations, fabrication des vidéos et suite jusqu'à la soutenance."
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
  sans: DM Sans
  serif: Bodoni Moda
layout: cover
glowSeed: fyc-seance-3
duration: 15min
timer: countdown
---

<div text-sm op50 tracking-widest uppercase mb-4>FYC · Séance 3 · Point à 50 %</div>

# Déployer une API<br>à différentes échelles

<div op50 text-xl mt-4>
Une même API, du poste local au déploiement automatisé.
</div>

<div mt-10 flex="~ gap-2 wrap">
  <div class="chip"><div i-logos-docker-icon /> Module 1 · 1 poste</div>
  <div class="chip"><div i-ph-hard-drives-duotone text-lime-600 /> Module 2 · 1 serveur</div>
  <div class="chip" op50><div i-logos-kubernetes /> Module 3 · 1 cluster</div>
  <div class="chip" op50><div i-logos-argo-icon /> Module 4 · GitOps</div>
</div>

<div op50 text-sm mt-10>Richard · Nicolas · Lucas</div>

<!--
[0:00 · 20 s]

Bonjour. Aujourd'hui on vous présente la moitié du cours : les modules 1 et 2,
complets sur Moodle, plus l'introduction et le test de positionnement.

Les modules 3 et 4 sont en gris : c'est la séance 4.
-->

---
layout: center
glow: bottom
class: text-center
---

<div op50 text-lg mb-6>Le fil rouge, en une ligne</div>

<div flex="~ gap-3 items-center justify-center wrap" text-xl>
  <div class="chip" p3 v-click="1"><div i-ph-laptop-duotone text-blue-600 /> 1 poste</div>
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div class="chip" p3 v-click="2"><div i-ph-hard-drives-duotone text-lime-600 /> 1 serveur</div>
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div class="chip" p3 v-click="3"><div i-ph-circles-three-duotone text-amber-600 /> 1 cluster</div>
  <div i-ph-arrow-right-duotone op30 v-click="4" />
  <div class="chip" p3 v-click="4"><div i-ph-git-branch-duotone text-purple-600 /> Déploiement automatisé</div>
</div>

<div mt-12 flex="~ gap-3 items-center justify-center" v-click="5">
  <div class="chip"><div i-logos-adonisjs-icon /> <span font-mono>demo-fyc-api</span></div>
  <div op30>+</div>
  <div class="chip"><div i-logos-postgresql /> PostgreSQL</div>
</div>

<div op50 mt-8 v-after>Le code de l'API ne change pas. Seule l'infrastructure change.</div>

<!--
[0:20 · 40 s]

Rappel rapide pour poser le cadre : une seule API, AdonisJS et PostgreSQL,
un CRUD de tweets et deux sondes /health et /ready.

On la déploie à quatre échelles. Chaque étape montre ses limites, et ces
limites motivent l'étape suivante.
-->

---
glow: right
---

# Depuis la séance 2 : le plan V2

<div op50 text-lg mt-2>Validé le 11/11. Moins de technologies, plus de profondeur.</div>

<div grid="~ cols-2 gap-12" mt-10>
  <div v-click="1">
    <div op50 text-sm tracking-widest uppercase mb-4>Ce qu'on garde</div>
    <div flex="~ col gap-4" text-lg>
      <div flex="~ gap-3 items-center"><div i-ph-squares-four-duotone text-blue-600 text-2xl /> 4 modules × 3 chapitres</div>
      <div flex="~ gap-3 items-center"><div i-ph-stack-duotone text-lime-600 text-2xl /> par chapitre : texte, vidéo, quiz</div>
      <div flex="~ gap-3 items-center"><div i-ph-flask-duotone text-amber-600 text-2xl /> 1 TP par module + cas pratique</div>
      <div flex="~ gap-3 items-center"><div i-ph-clock-duotone text-purple-600 text-2xl /> ~13 h pour l'apprenant</div>
    </div>
  </div>
  <div v-click="2">
    <div op50 text-sm tracking-widest uppercase mb-4>Ce qui passe en « pour aller plus loin »</div>
    <div flex="~ gap-2 wrap" text-base>
      <div class="chip" op60>Docker Swarm</div>
      <div class="chip" op60>Kubernetes managé</div>
      <div class="chip" op60>Terraform / OpenTofu</div>
      <div class="chip" op60>Ansible</div>
      <div class="chip" op60>Kustomize</div>
      <div class="chip" op60>Opérateurs</div>
      <div class="chip" op60>Autoscaling de nœuds</div>
    </div>
  </div>
</div>

<!--
[1:00 · 1 min]

Le gros changement depuis la dernière séance : on a simplifié le plan.
Le premier syllabus empilait trop d'outils pour 13 heures.

Le plan V2 tient en 12 chapitres, chacun avec un texte d'environ 2,5 pages,
une vidéo de 5 à 8 minutes et un quiz de 5 questions.

Tout ce qui sort du périmètre n'est pas perdu : c'est cité dans la vidéo
de conclusion « Pour aller plus loin ».
-->

---
glow: top
---

# Où on en est

<div grid="~ cols-[max-content_repeat(4,1fr)] gap-x-6 gap-y-5 items-center" mt-10 text-lg>
  <div />
  <div op50 text-sm tracking-widest uppercase text-center>Textes</div>
  <div op50 text-sm tracking-widest uppercase text-center>Vidéos</div>
  <div op50 text-sm tracking-widest uppercase text-center>Quiz</div>
  <div op50 text-sm tracking-widest uppercase text-center>TP</div>

  <div v-click="1">Intro & prérequis</div>
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div justify-self-center op75 text-base v-after>positionnement</div>
  <div justify-self-center op30 v-after>—</div>

  <div v-click="2">Module 1 · 1 poste</div>
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />

  <div v-click="3">Module 2 · 1 serveur</div>
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />
  <div i-ph-check-circle-duotone text-lime-600 text-2xl justify-self-center v-after />

  <div op50 v-click="4">Module 3 · 1 cluster</div>
  <div i-ph-circle-half-duotone text-amber-600 text-2xl justify-self-center v-after />
  <div i-ph-circle-half-duotone text-amber-600 text-2xl justify-self-center v-after />
  <div i-ph-circle-dashed-duotone op30 text-2xl justify-self-center v-after />
  <div i-ph-circle-dashed-duotone op30 text-2xl justify-self-center v-after />

  <div op50 v-after>Module 4 · GitOps</div>
  <div i-ph-circle-half-duotone text-amber-600 text-2xl justify-self-center v-after />
  <div i-ph-circle-half-duotone text-amber-600 text-2xl justify-self-center v-after />
  <div i-ph-circle-dashed-duotone op30 text-2xl justify-self-center v-after />
  <div i-ph-circle-dashed-duotone op30 text-2xl justify-self-center v-after />
</div>

<div mt-10 flex="~ gap-3 items-center" text-base op75 v-click="5">
  <div i-ph-graduation-cap-duotone text-blue-600 text-2xl />
  Déposé sur Moodle : intro, test de positionnement, modules 1 et 2.
</div>

<!--
[2:00 · 1 min]

[À VÉRIFIER avant vendredi : chaque coche doit correspondre à ce qui est
réellement en ligne sur Moodle.]

Les deux premiers modules sont complets : 6 chapitres, 6 vidéos, 6 quiz,
TP1 et TP2. Plus V00, V01 et le test de positionnement.

Pour les modules 3 et 4, l'avance est réelle : le code du dépôt est fini
jusqu'au tag 4.3 et les vidéos sont déjà scénarisées. Il reste les textes,
les quiz, les TP et le rendu final.
-->

---
layout: section
glow: left
---

<div flex="~ col gap-2 items-center" text-center>
  <div op50 text-sm tracking-widest uppercase>Module 1 · ~3 h</div>
  <div text-5xl class="module-word" mt2>Conteneuriser l'API</div>
  <div op50 text-xl mt3>Une stack complète sur un poste</div>
</div>

---
class: text-2xl
glow: right
---

# Module 1 · trois chapitres

<div grid="~ cols-[max-content_min-content_auto] items-center gap-x-10 gap-y-9" py9>
  <div flex="~ gap-2 items-center" text-blue-600 v-click>
    <div i-ph-cube-duotone text-2xl />
    <span>1.1 Du serveur au conteneur</span>
  </div>
  <div i-ph-arrow-right-duotone op50 v-click />
  <div text-lg op75 v-after flex="~ gap-3 items-center">VM vs conteneur <span class="chip" text-xs>sujet complexe n°1</span></div>

  <div flex="~ gap-2 items-center" text-lime-600 v-click>
    <div i-ph-file-code-duotone text-2xl />
    <span>1.2 Construire l'image</span>
  </div>
  <div i-ph-arrow-right-duotone op50 v-click />
  <div text-lg op75 v-after>Dockerfile multi-stage, cache de couches</div>

  <div flex="~ gap-2 items-center" text-amber-600 v-click>
    <div i-ph-stack-duotone text-2xl />
    <span>1.3 Lancer la stack</span>
  </div>
  <div i-ph-arrow-right-duotone op50 v-click />
  <div text-lg op75 v-after>Compose : API + PostgreSQL + volume</div>
</div>

<div v-click flex="~ gap-3 items-center" text-lg>
  <div i-ph-flask-duotone text-purple-600 text-2xl flex-none />
  <div op75><b>TP1</b> · lancer la stack, vérifier <code>/ready</code>, prouver la persistance après un <code>down</code></div>
</div>

<!--
[3:00 · 1 min]

Le module 1 part d'une question : où faire tourner une application, et
comment isoler ses dépendances.

1.1 est l'un des deux sujets complexes demandés : la différence entre une
machine virtuelle et un conteneur.

1.2 écrit le Dockerfile, 1.3 assemble API et base avec Compose.

TP1 : l'apprenant crée un tweet, fait docker compose down puis up, et
prouve que le tweet est toujours là grâce au volume.
-->

---
layout: center
glow: bottom
class: text-center
---

<div op50 text-sm tracking-widest uppercase mb-6>Extrait · vidéo 1.1 · 7 min</div>

<div text-4xl leading-relaxed>
Une VM embarque <span text-rose-600>un système entier</span>.<br>
Un conteneur partage <span text-lime-600>le noyau de l'hôte</span>.
</div>

<div op50 text-xl mt-8 v-click>
[Lancer l'extrait vidéo ici · ~1 min]
</div>

<!--
[4:00 · 1 min 30]

Démonstration d'un extrait. [Choisir le passage vm-vs-conteneur de V1-1,
ou intégrer la vidéo directement dans la slide.]

Ce qu'on veut montrer au mentor : le format motion des sujets complexes,
la lisibilité du texte à l'écran et la voix off.
-->

---
layout: section
glow: right
---

<div flex="~ col gap-2 items-center" text-center>
  <div op50 text-sm tracking-widest uppercase>Module 2 · ~3 h</div>
  <div text-5xl class="module-word" mt2>Mettre en ligne</div>
  <div op50 text-xl mt3>Une API publique sur un seul serveur</div>
</div>

---
class: text-2xl
glow: left
---

# Module 2 · trois chapitres

<div grid="~ cols-[max-content_min-content_auto] items-center gap-x-10 gap-y-9" py9>
  <div flex="~ gap-2 items-center" text-blue-600 v-click>
    <div i-ph-package-duotone text-2xl />
    <span>2.1 Publier l'image</span>
  </div>
  <div i-ph-arrow-right-duotone op50 v-click />
  <div text-lg op75 v-after>registre, tags immuables, GitHub Actions vers GHCR</div>

  <div flex="~ gap-2 items-center" text-lime-600 v-click>
    <div i-ph-globe-duotone text-2xl />
    <span>2.2 Déployer sur un VPS</span>
  </div>
  <div i-ph-arrow-right-duotone op50 v-click />
  <div text-lg op75 v-after>Compose sur le serveur, Nginx en reverse proxy, TLS Certbot</div>

  <div flex="~ gap-2 items-center" text-amber-600 v-click>
    <div i-ph-warning-duotone text-2xl />
    <span>2.3 Les limites d'une machine</span>
  </div>
  <div i-ph-arrow-right-duotone op50 v-click />
  <div text-lg op75 v-after>panne, mise à jour, montée en charge</div>
</div>

<div v-click flex="~ gap-3 items-center" text-lg>
  <div i-ph-flask-duotone text-purple-600 text-2xl flex-none />
  <div op75><b>TP2</b> · déployer sur son VPS, provoquer des pannes, remplir la grille</div>
</div>

<!--
[5:30 · 1 min]

Le module 2 sort l'API du poste. Le serveur ne construit rien : il tire
l'image publiée par la CI.

2.2 est un screencast : provisionnement, Compose, Nginx, certificat.

2.3 n'a pas de code : c'est un bilan. L'apprenant casse son serveur de
plusieurs façons et mesure les coupures.
-->

---
glow: top
---

# TP2 · la grille de panne

<div op50 text-lg mt-2>Une sonde <code>curl /ready</code> toutes les secondes, et on casse.</div>

<div mt-4 class="tight-table">

| Scénario | Coupure | Qui répare ? |
| --- | --- | --- |
| Crash de l'API | quelques secondes | Docker |
| Base arrêtée | jusqu'à intervention | Un humain |
| Redémarrage du serveur | 30 s à 2 min | systemd + Docker |
| Mise à jour de l'image | quelques secondes | Un humain |
| Panne du VPS | jusqu'à intervention | Un humain |
| Montée en charge | latence qui grimpe | Personne |

</div>

<div v-click mt-4 flex="~ gap-3 items-center" text-lg>
  <div i-ph-arrow-bend-down-right-duotone text-rose-600 text-2xl />
  <div>Quatre limites, quatre réponses de Kubernetes au module 3.</div>
</div>

<!--
[6:30 · 1 min]

C'est l'exercice dont on est le plus fiers : au lieu d'affirmer qu'un seul
serveur est fragile, on le fait mesurer.

Point unique de défaillance, mise à jour avec coupure, scaling vertical
seulement, réparation manuelle. Ces quatre constats sont exactement le
programme du module 3 : plusieurs nœuds, état désiré, rolling update, HPA.
-->

---
glow: right
---

# Évaluer l'apprenant

<div grid="~ cols-2 gap-12" mt-10>
  <div flex="~ col gap-6" text-lg>
    <div flex="~ gap-3 items-start" v-click>
      <div i-ph-compass-duotone text-blue-600 text-2xl flex-none mt1 />
      <div>
        <div>Test de positionnement</div>
        <div op50 text-base mt1>8 questions, avant le module 1</div>
      </div>
    </div>
    <div flex="~ gap-3 items-start" v-click>
      <div i-ph-list-checks-duotone text-lime-600 text-2xl flex-none mt1 />
      <div>
        <div>Quiz de chapitre</div>
        <div op50 text-base mt1>5 QCM corrigés × 6 chapitres = 30 questions</div>
      </div>
    </div>
    <div flex="~ gap-3 items-start" v-click>
      <div i-ph-terminal-window-duotone text-amber-600 text-2xl flex-none mt1 />
      <div>
        <div>TP1 et TP2</div>
        <div op50 text-base mt1>exercices non-QCM, avec corrigé</div>
      </div>
    </div>
  </div>

  <div v-click border-l="2 gray-400/30" pl-10 flex="~ col justify-center">
    <div op50 text-sm tracking-widest uppercase mb-4>À tester ensemble</div>
    <div text-xl>Le quiz du chapitre 1.2<br>sur Moodle, en direct.</div>
    <div op50 text-base mt-4>[Préparer un compte apprenant de test]</div>
  </div>
</div>

<!--
[7:30 · 1 min 30]

La séance 3 prévoit le test des QCM : on propose de passer un quiz ensemble.

[Choisir le quiz à montrer, préparer un compte étudiant pour voir la vue
apprenant et le corrigé.]
-->

---
glow: bottom
---

# Comment on fabrique les vidéos

<div grid="~ cols-3 gap-8" mt-12>
  <div flex="~ col gap-3" v-click>
    <div i-ph-film-strip-duotone text-blue-600 text-3xl />
    <div text-xl>Motion en code</div>
    <div op50 text-base>Remotion : chaque scène est un composant, synchronisé sur le texte de la voix off</div>
  </div>
  <div flex="~ col gap-3" v-click>
    <div i-ph-monitor-play-duotone text-lime-600 text-3xl />
    <div text-xl>Screencasts scriptés</div>
    <div op50 text-base>terminal, VS Code, navigateur filmés automatiquement sur le vrai dépôt</div>
  </div>
  <div flex="~ col gap-3" v-click>
    <div i-ph-microphone-duotone text-amber-600 text-3xl />
    <div text-xl>Prompteur</div>
    <div op50 text-base>le texte défile calé sur les animations : la voix tombe au bon moment</div>
  </div>
</div>

<div v-click mt-12 flex="~ gap-3 items-center" text-lg>
  <div i-ph-arrows-clockwise-duotone text-purple-600 text-2xl flex-none />
  <div op75>Corriger une phrase = modifier un texte et relancer le rendu, pas remonter une vidéo.</div>
</div>

<!--
[9:00 · 1 min]

Un mot sur la production, parce que c'est ce qui nous permet de tenir
1 h 30 de vidéo.

Les visuels sont du code. Les démos sont rejouées automatiquement sur le
vrai dépôt, donc elles restent justes si le code change.

Le même texte sert à la voix off, aux sous-titres et à l'export vers le
support écrit.

[À décider en équipe : mentionner ou non la voix off générée.]
-->

---
glow: left
---

# Le dépôt, support du cours

<div op50 text-lg mt-2><span font-mono>github.com/rchrdkvcs/demo-fyc-api</span></div>

<div flex="~ gap-2 wrap" mt-10 text-base font-mono>
  <div class="chip" v-click="1">0.1</div>
  <div class="chip" text-blue-600 v-click="1">1.1</div>
  <div class="chip" text-blue-600 v-click="1">1.2</div>
  <div class="chip" text-blue-600 v-click="1">1.3</div>
  <div class="chip" text-lime-600 v-click="1">2.1</div>
  <div class="chip" text-lime-600 v-click="1">2.2</div>
  <div class="chip" text-lime-600 v-click="1">2.3</div>
  <div class="chip" op50 v-click="2">3.1</div>
  <div class="chip" op50 v-click="2">3.2</div>
  <div class="chip" op50 v-click="2">3.3</div>
  <div class="chip" op50 v-click="2">4.1</div>
  <div class="chip" op50 v-click="2">4.2</div>
  <div class="chip" op50 v-click="2">4.3</div>
</div>

<div grid="~ cols-2 gap-12" mt-12 text-lg>
  <div flex="~ gap-3 items-start" v-click="3">
    <div i-ph-git-branch-duotone text-blue-600 text-2xl flex-none mt1 />
    <div>
      <div>Un tag par chapitre</div>
      <div op50 text-base mt1>on repart de n'importe quel checkpoint</div>
    </div>
  </div>
  <div flex="~ gap-3 items-start" v-click="4">
    <div i-ph-check-square-duotone text-lime-600 text-2xl flex-none mt1 />
    <div>
      <div>Code fini jusqu'au cas pratique</div>
      <div op50 text-base mt1>images multi-arch publiées sur GHCR</div>
    </div>
  </div>
</div>

<!--
[10:00 · 45 s]

Le dépôt est le fil rouge concret : un tag Git par chapitre. L'apprenant
qui décroche peut repartir du checkpoint suivant.

Tout le code est terminé jusqu'au corrigé du cas pratique, tag 4.3. C'est
ce qui sécurise la deuxième moitié.
-->

---
glow: top
---

# D'ici la séance 4

<div flex="~ col gap-7" mt-10 text-xl>
  <div flex="~ gap-4 items-start" v-click>
    <div i-ph-circles-three-duotone text-amber-600 text-3xl flex-none />
    <div>
      <div>Module 3 · Kubernetes sur k3d</div>
      <div op50 text-base mt1>état désiré <span class="chip" text-xs ml-1>sujet complexe n°2</span> · déploiement · self-healing et HPA · TP3</div>
    </div>
  </div>
  <div flex="~ gap-4 items-start" v-click>
    <div i-ph-git-branch-duotone text-purple-600 text-3xl flex-none />
    <div>
      <div>Module 4 · GitOps avec Argo CD</div>
      <div op50 text-base mt1>Git source de vérité · sync et dérive · cas pratique <code>/version</code> + correction vidéo</div>
    </div>
  </div>
  <div flex="~ gap-4 items-start" v-click>
    <div i-ph-exam-duotone text-blue-600 text-3xl flex-none />
    <div>
      <div>Test final et clôture</div>
      <div op50 text-base mt1>40 QCM · vidéo « Pour aller plus loin » · V0 du support de soutenance</div>
    </div>
  </div>
</div>

<div v-click mt-10 flex="~ gap-6" text-base op75>
  <div><b>08/01</b> 100 % sur Moodle</div>
  <div><b>25/01</b> anti-plagiat, relecture, sous-titres</div>
  <div><b>05/02</b> soutenance</div>
</div>

<!--
[10:45 · 1 min]

La suite : modules 3 et 4, le test final de 40 questions, la correction
vidéo du cas pratique et la vidéo de conclusion.

Le 8 janvier tout est sur Moodle. Le 25 janvier, version définitive avec
rapport anti-plagiat et sous-titres.
-->

---
layout: center
glow: right
---

# Nos questions

<div flex="~ col gap-6" mt-10 text-xl>
  <div flex="~ gap-3 items-center" v-click><div i-ph-question-duotone text-blue-600 text-2xl /> [Équilibre texte / vidéo : le volume écrit vous convient-il ?]</div>
  <div flex="~ gap-3 items-center" v-click><div i-ph-question-duotone text-lime-600 text-2xl /> [Niveau des quiz : trop faciles, trop durs ?]</div>
  <div flex="~ gap-3 items-center" v-click><div i-ph-question-duotone text-amber-600 text-2xl /> [Prérequis du TP2 : faut-il fournir un VPS ou une alternative locale ?]</div>
</div>

<!--
[11:45 · 30 s]

[Questions à arbitrer en équipe avant vendredi. La 3e est un vrai sujet :
TP2 suppose un VPS et un nom de domaine, ce qui a un coût pour l'apprenant.]
-->

---
layout: thanks
glow: top
---

<div text-sm op50 tracking-widest uppercase mb-4>Point à 50 %</div>

<div text-4xl leading-snug>
Deux modules <span text-lime-600>en ligne</span>.<br>
Le code de la suite <span text-lime-600>déjà prêt</span>.
</div>

<div op50 text-xl mt-8 v-click>
Place à Moodle.
</div>

<!--
[12:15]

On passe sur Moodle pour parcourir le cours en vue apprenant.
-->
