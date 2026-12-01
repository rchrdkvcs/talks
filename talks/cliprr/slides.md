---
theme: default
title: "cliprr : 200 clips par soir, un pouce"
slug: cliprr
event: Développement mobile Flutter · Projet final
date: 2026-12-01
lang: fr
description: L'application Flutter qui transforme la revue de centaines de clips Twitch en un fil vertical façon TikTok, trié d'un swipe façon Tinder, avec des demandes de clip qui marchent même hors ligne.
status: ready
tags:
  - flutter
  - mobile
  - twitch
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
glowSeed: cliprr
duration: 7min
timer: countdown
---

<div text-sm op50 tracking-widest uppercase mb-4>Développement mobile Flutter · Projet final</div>

<img src="/cliprr-logo.svg" h-18 alt="cliprr" />

<div op50 text-xl mt-6>
200 clips par soir à trier. Un pouce suffit.
</div>

<div mt-10 flex="~ gap-2 wrap">
  <div class="chip"><div i-vscode-icons-file-type-flutter /> Flutter</div>
  <div class="chip"><div i-logos-dart /> Dart</div>
</div>

<!--
Bonjour. Je vais vous présenter cliprr mobile : comment je suis passé de 200
clips à trier chaque soir sur un ordinateur, à un tri au pouce sur mon
téléphone.
-->

---
glow: top
---

# Je me suis fait un outil

<div mt-10 flex="~ gap-3 items-center justify-center wrap" text-lg>
  <div class="chip" p3 v-click="1"><div i-logos-twitch /> Live Twitch</div>
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div class="chip" p3 v-click="2"><div i-ph-chart-line-up-duotone text-amber-600 /> Moment fort</div>
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div class="chip" p3 v-click="3"><div i-ph-film-strip-duotone text-blue-600 /> Clip 9:16</div>
  <div i-ph-arrow-right-duotone op30 v-click="4" />
  <div class="chip" p3 v-click="4" text-rose-600><div i-ph-user-focus-duotone /> Je valide</div>
  <div i-ph-arrow-right-duotone op30 v-click="5" />
  <div class="chip" p3 v-click="5"><div i-logos-tiktok-icon /> Publié</div>
</div>

<div grid="~ cols-3 gap-10" mt-14 text-lg>
  <div v-click="2">
    <div i-ph-chat-circle-dots-duotone text-amber-600 text-3xl />
    <div mt-3>Il détecte</div>
    <div op50 text-base mt-1>le chat s’emballe par rapport à son habitude : c’est un moment</div>
  </div>
  <div v-click="3">
    <div i-ph-scissors-duotone text-blue-600 text-3xl />
    <div mt-3>Il monte</div>
    <div op50 text-base mt-1>découpe, recadrage vertical, sous-titres, titre et hashtags</div>
  </div>
  <div v-click="5">
    <div i-ph-paper-plane-tilt-duotone text-lime-600 text-3xl />
    <div mt-3>Il publie</div>
    <div op50 text-base mt-1>sur les plateformes connectées, une fois le clip validé</div>
  </div>
</div>

<div op50 text-base mt-10 text-center v-click="6">
Un seul geste humain : décider.
</div>

<!--
Le point de départ : je me suis fait un outil, cliprr, qui publie des clips de
streams Twitch automatiquement.

[click] Il surveille des chaînes Twitch en direct.

[click] Quand le chat s'emballe par rapport à son habitude, c'est un moment fort.

[click] Il découpe le passage, le recadre en vertical, le sous-titre, écrit
titre et hashtags.

[click] Il reste une seule étape humaine : moi, qui décide si le clip mérite
d'être publié.

[click] Une fois validé, il part tout seul sur les plateformes connectées.

[click] Un seul geste humain reste : décider. → Montrer vite fait l'admin web :
liste des clips, une page clip.
-->

---
layout: center
glow: right
class: text-center
---

<div text-9xl font-semibold tracking-tight text-rose-600>200+</div>

<div text-3xl mt-4>clips à trier, chaque soir</div>

<div op50 text-xl mt-10 v-click>
Pour chacun : l’ouvrir, le regarder, décider, passer au suivant.
</div>

<!--
Et très vite, le problème est apparu : avec plusieurs chaînes surveillées, je me
suis retrouvé avec plus de 200 clips par soir à passer en revue.

[click] Pour chacun : l'ouvrir, le regarder, décider, passer au suivant. 200 fois.
-->

---
glow: left
---

# L’admin web n’est pas faite pour ça

<div grid="~ cols-[max-content_min-content_auto] gap-x-5 gap-y-8 items-center" mt-12 text-xl>
  <div i-ph-desktop-duotone text-blue-600 text-3xl v-click="1" />
  <div i-ph-arrow-right-duotone op30 v-click="1" />
  <div v-click="1">Il faut être <span font-semibold>devant un ordinateur</span> <span op50>· alors que les clips sont faits pour un téléphone</span></div>

  <div i-ph-cursor-click-duotone text-amber-600 text-3xl v-click="2" />
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div v-click="2">Une décision = <span font-semibold>plusieurs clics</span> <span op50>· ouvrir, lire, valider, revenir</span></div>

  <div i-ph-battery-low-duotone text-rose-600 text-3xl v-click="3" />
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div v-click="3">200 fois de suite, <span font-semibold>c’est une corvée</span> <span op50>· et je repoussais le tri</span></div>
</div>

<!--
L'interface web est très complète pour éditer un clip, mais elle n'est pas
pensée pour en trier 200.

[click] Il faut être devant un ordinateur, alors que ce sont des vidéos verticales faites
pour un téléphone.

[click] Chaque décision demande plusieurs clics : ouvrir, lire, valider, revenir.

[click] Et 200 fois de suite, ça devient une corvée : je repoussais le tri, et les clips perdaient leur
fraîcheur.
-->

---
glow: bottom
---

# L’idée : TikTok × Tinder

<div grid="~ cols-[1fr_min-content_1fr] gap-8 items-center" mt-6>

<div flex="~ gap-8 items-center">
  <div class="phone">
    <div class="feed">
      <div class="post post-a"><div i-ph-play-fill text-white text-3xl op80 /></div>
      <div class="post post-b"><div i-ph-play-fill text-white text-3xl op80 /></div>
      <div class="post post-c"><div i-ph-play-fill text-white text-3xl op80 /></div>
    </div>
    <div class="side">
      <div i-ph-heart-fill /><div i-ph-chat-circle-fill /><div i-ph-share-fat-fill />
    </div>
    <div class="hint"><div i-ph-caret-double-up-bold /></div>
  </div>
  <div v-click="1">
    <div flex="~ gap-2 items-center" text-xl><div i-logos-tiktok-icon /> TikTok</div>
    <div op50 text-base mt-3>une vidéo plein écran,<br>la suivante d’un geste vertical</div>
  </div>
</div>

<div text-5xl op30 v-click="2">×</div>

<div flex="~ gap-8 items-center">
  <div class="phone phone-light">
    <div class="deck">
      <div class="card card-back" />
      <div class="card card-top">
        <div class="stamp stamp-yes">J’AIME</div>
        <div class="stamp stamp-no">NON</div>
      </div>
    </div>
    <div class="actions">
      <div class="btn btn-no"><div i-ph-x-bold /></div>
      <div class="btn btn-yes"><div i-ph-heart-fill /></div>
    </div>
  </div>
  <div v-click="2">
    <div flex="~ gap-2 items-center" text-xl><div i-ph-heart-duotone text-rose-600 /> Tinder</div>
    <div op50 text-base mt-3 whitespace-nowrap>à droite : j’aime<br>à gauche : j’aime pas</div>
  </div>
</div>
</div>

<style>
.phone { position: relative; width: 9.5rem; height: 19rem; border-radius: 1.75rem; border: 3px solid #44403c; background: #0c0a09; overflow: hidden; box-shadow: 0 16px 32px -14px rgb(0 0 0 / .25); flex-shrink: 0; }
.phone-light { background: #f5f5f4; }
.feed { position: absolute; inset: 0; animation: feed-scroll 6s cubic-bezier(.7,0,.3,1) infinite; }
.post { height: 100%; display: flex; align-items: center; justify-content: center; }
.post-a { background: linear-gradient(160deg, #8e84b8, #c48ba6); }
.post-b { background: linear-gradient(160deg, #7fa7b5, #8a8fba); }
.post-c { background: linear-gradient(160deg, #8e84b8, #c48ba6); }
@keyframes feed-scroll { 0%, 30% { transform: translateY(0); } 40%, 70% { transform: translateY(-100%); } 80%, 100% { transform: translateY(-200%); } }
.side { position: absolute; right: .6rem; bottom: 3.5rem; display: flex; flex-direction: column; gap: .9rem; color: white; font-size: 1.3rem; opacity: .9; }
.hint { position: absolute; left: 50%; bottom: .9rem; transform: translateX(-50%); color: white; font-size: 1.8rem; animation: hint-up 2s ease-in-out infinite; }
@keyframes hint-up { 0%, 100% { transform: translate(-50%, 0); opacity: .4; } 50% { transform: translate(-50%, -.6rem); opacity: 1; } }
.deck { position: absolute; inset: .9rem .9rem 4.5rem; }
.card { position: absolute; inset: 0; border-radius: 1rem; }
.card-back { background: #e7e5e4; transform: scale(.94) translateY(.5rem); }
.card-top { background: linear-gradient(160deg, #e0a47e, #c98390); box-shadow: 0 8px 20px -6px rgb(0 0 0 / .35); animation: card-swing 4s ease-in-out infinite; transform-origin: 50% 120%; }
@keyframes card-swing { 0%, 15%, 50%, 65%, 100% { transform: rotate(0); } 30%, 40% { transform: rotate(9deg) translateX(.5rem); } 80%, 90% { transform: rotate(-9deg) translateX(-.5rem); } }
.stamp { position: absolute; top: 1rem; left: .8rem; padding: .1rem .5rem; border: 3px solid #7c9a5a; color: #7c9a5a; background: rgb(255 255 255 / .85); border-radius: .4rem; font-weight: 700; font-size: .8rem; letter-spacing: .05em; transform: rotate(-14deg); opacity: 0; animation: stamp-yes 4s ease-in-out infinite; }
@keyframes stamp-yes { 0%, 20%, 45%, 100% { opacity: 0; } 30%, 40% { opacity: 1; } }
.stamp-no { left: auto; right: .8rem; border-color: #c25b70; color: #c25b70; transform: rotate(14deg); animation-name: stamp-no; }
@keyframes stamp-no { 0%, 70%, 95%, 100% { opacity: 0; } 80%, 90% { opacity: 1; } }
.actions { position: absolute; left: 0; right: 0; bottom: .9rem; display: flex; justify-content: center; gap: 1.4rem; }
.btn { width: 2.6rem; height: 2.6rem; border-radius: 9999px; background: white; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; box-shadow: 0 4px 10px -2px rgb(0 0 0 / .2); }
.btn-no { color: #c25b70; }
.btn-yes { color: #7c9a5a; }
@media (prefers-reduced-motion: reduce) { .feed, .hint, .card-top, .stamp { animation: none; } }
</style>

<div text-center text-xl mt-8 v-click="3">Un clip, <span text-rose-600>une décision</span>, une seconde.</div>

<!--
D'où l'idée de l'application : mélanger les deux gestes que tout le monde
connaît déjà.

[click] De TikTok, le défilement vertical : un clip en plein écran, le suivant d'un
glissement.

[click] De Tinder, le swipe : à droite j'aime, je valide ; à gauche j'aime
pas, je rejette.

[click] Résultat : un clip, une décision, une seconde. Et ça se fait depuis le canapé.
-->

---
layout: section
glow: top
---

<div op50 text-sm tracking-widest uppercase mb-6>Flutter</div>

<div text-6xl class="module-word">L’application mobile</div>

<!--
Passons à l'application, qui est le cœur du projet.
-->

---
glow: right
---

# Un fil, quatre onglets, deux gestes

<div grid="~ cols-[max-content_auto] gap-12 items-center" mt-6>

<div flex="~ gap-4">
  <img src="/screens/02-fil-valides.jpg" alt="Onglet Validés du fil" rounded-2xl class="ring-1 ring-black/10 shadow-xl" h-88 />
  <img src="/screens/08-reglages.jpg" alt="Écran des réglages" rounded-2xl class="ring-1 ring-black/10 shadow-xl" h-88 v-click="4" />
</div>

<div>
  <div grid="~ cols-[max-content_max-content_max-content] gap-x-10 gap-y-4" text-lg>
    <div op50 text-sm uppercase tracking-wider>Fil</div>
    <div op50 text-sm uppercase tracking-wider flex="~ gap-1 items-center">Swipe <div i-ph-arrow-right-bold /></div>
    <div op50 text-sm uppercase tracking-wider flex="~ gap-1 items-center"><div i-ph-arrow-left-bold /> Swipe</div>
    <div>À valider</div><div text-lime-600>valide</div><div text-rose-600>rejette</div>
    <div>Validés</div><div text-lime-600>marque publié</div><div text-rose-600>rejette</div>
    <div>Publiés</div><div op30>-</div><div op30>-</div>
    <div>Rejetés</div><div text-lime-600>repêche</div><div op30>-</div>
  </div>

  <div flex="~ col gap-3" mt-8 text-base>
    <div flex="~ gap-3 items-center" v-click><div i-ph-hand-tap-duotone text-blue-600 text-xl /> <span>Boutons équivalents à côté de la vidéo</span></div>
    <div flex="~ gap-3 items-center" v-click><div i-ph-arrow-counter-clockwise-duotone text-amber-600 text-xl /> <span>Décision immédiate, sans temps de chargement</span></div>
    <div flex="~ gap-3 items-center" v-click><div i-ph-note-pencil-duotone text-purple-600 text-xl /> <span>« Détails » : titre, hashtags, sous-titres, transcription</span></div>
    <div flex="~ gap-3 items-center" v-click><div i-ph-gear-six-duotone text-lime-600 text-xl /> <span>Réglages : onglet Rejetés, ordre, lecture auto, son, vibrations</span></div>
  </div>
</div>
</div>

<!--
Le fil se décline en quatre onglets qui suivent la vie d'un clip : à valider,
validés, publiés, rejetés. Le même geste a un sens selon l'onglet : à droite je
valide, je marque publié, ou je repêche un clip rejeté.

[click] Les mêmes décisions existent en boutons, à côté de la vidéo.

[click] La décision est appliquée tout de suite à l'écran, on enchaîne sans
attendre.

[click] Et si je veux retoucher un clip avant de le valider, « Détails » ouvre une
feuille avec titre, hashtags, sous-titres et transcription.

[click] Enfin, les réglages : le bilan des 7 derniers jours, l'onglet Rejetés à
afficher ou non, l'ordre des clips, la lecture automatique, le son au démarrage et les vibrations.
-->

---
glow: left
---

# Et quand je regarde un live ?

<div grid="~ cols-[max-content_max-content_auto] gap-10 items-center" mt-6>

<img src="/screens/06-chaines.jpg" alt="Page Chaînes avec le bouton Clipper" rounded-2xl class="ring-1 ring-black/10 shadow-xl" h-88 v-click="1" />
<img src="/screens/10-nouvelle-demande.jpg" alt="Formulaire de nouvelle demande de clip" rounded-2xl class="ring-1 ring-black/10 shadow-xl" h-88 v-click="2" />

<div flex="~ col gap-7" text-lg>
  <div v-click="1">
    <div flex="~ gap-3 items-center"><div i-ph-scissors-duotone text-blue-600 text-2xl /> Le bouton Clipper</div>
    <div op50 text-base mt-2>Le chat ne réagit pas toujours. Un appui : « clippe ça, maintenant ».</div>
  </div>
  <div v-click="2">
    <div flex="~ gap-3 items-center"><div i-ph-database-duotone text-sky-600 text-2xl /> Une demande de clip</div>
    <div op50 text-base mt-2>Gardée sur le téléphone, puis envoyée au serveur.</div>
  </div>
  <div v-click="3">
    <div flex="~ gap-3 items-center"><div i-ph-wifi-slash-duotone text-rose-600 text-2xl /> Même sans réseau</div>
    <div op50 text-base mt-2>Créer, modifier, chercher, filtrer, supprimer : tout marche hors ligne.</div>
  </div>
</div>
</div>

<!--
Deuxième usage : quand je regarde moi-même un live.

[click] Le chat ne réagit pas toujours aux bons moments. Depuis la page Chaînes, le bouton « Clipper » dit au
serveur : clippe ça, maintenant.

[click] Chaque appui crée une demande de clip. Elle est d'abord gardée sur le
téléphone, puis envoyée au serveur.

[click] Même sans réseau : je peux créer, modifier, chercher, filtrer ou
supprimer mes demandes, elles partent dès que le réseau revient.
-->

---
layout: center
glow: bottom
class: text-center
---

<div op50 text-sm tracking-widest uppercase mb-6>Sur mon iPhone</div>

<div text-5xl class="module-word">Démonstration</div>

<div mt-11 w-fit mx-auto flex="~ col gap-4 items-start" text-sm>
  <div flex="~ gap-2 items-center" v-click>
    <div op50 w-28 text-right mr-2>Connecté</div>
    <div class="chip" p2><div i-ph-hand-swipe-right-duotone text-lime-600 /> Swiper le fil</div>
    <div i-ph-arrow-right-duotone op30 />
    <div class="chip" p2><div i-ph-note-pencil-duotone text-purple-600 /> Détails</div>
  </div>
  <div flex="~ gap-2 items-center" v-click>
    <div op50 w-28 text-right mr-2>Mode avion</div>
    <div class="chip" p2><div i-ph-plus-circle-duotone text-blue-600 /> Créer</div>
    <div i-ph-arrow-right-duotone op30 />
    <div class="chip" p2><div i-ph-pencil-simple-duotone text-amber-600 /> Modifier</div>
    <div i-ph-arrow-right-duotone op30 />
    <div class="chip" p2><div i-ph-magnifying-glass-duotone text-lime-600 /> Chercher · filtrer</div>
    <div i-ph-arrow-right-duotone op30 />
    <div class="chip" p2><div i-ph-trash-duotone text-rose-600 /> Supprimer</div>
    <div i-ph-arrow-right-duotone op30 />
    <div class="chip" p2><div i-ph-power-duotone text-purple-600 /> Relancer</div>
    <div i-ph-arrow-right-duotone op30 />
    <div class="chip" p2><div i-ph-chart-bar-duotone text-blue-600 /> Synthèse</div>
  </div>
</div>

<!--
DÉMO : iPhone en recopie d'écran sur le projecteur

Avant le talk : app connectée au serveur (joignable depuis l'iPhone), quelques
clips dans « À valider », aucune demande de clip en base, iPhone recopié,
mode avion PAS encore activé.

[click] Partie 1 : le tri (30 s, connecté)
1. Ouvrir l'app sur le fil « À valider ». Défiler verticalement : clip suivant.
2. Swipe à droite → validé (toast). Swipe à gauche → rejeté.
3. « Détails » sur un clip : titre, hashtags, transcription. Fermer.

[click] Partie 2 : les demandes de clip, sans réseau (1 min 30)
4. Activer le mode avion devant la salle. Chaînes → « Demandes de clip ».
5. « Nouvelle demande » → « Enregistrer » à vide → « Chaîne requise »,
   « Décrivez le moment ».
6. Chaîne kameto, note « Il rate le saut le plus simple » → Enregistrer.
   Toast « Demande enregistrée », statut « À envoyer ».
7. Deuxième demande : squeezie, « Fou rire en plein live ».
8. Ouvrir la première → fiche (créée le, modifiée le, identifiant) → Modifier la
   note → Enregistrer → « Modifiée le » a changé.
9. Rechercher « rire » → une seule reste. Vider. Filtre « Refusée » →
   « Aucun résultat » (≠ « Aucune demande ») → « Tout afficher ».
10. Ouvrir « Fou rire » → Supprimer → confirmation → toast.
11. Fermer l'app depuis le sélecteur d'apps, la rouvrir → même liste,
    note modifiée conservée.
12. Montrer la synthèse : « Cette semaine », « 1 à envoyer ».

Bonus si le temps le permet : couper le mode avion → tirer la liste → la demande
passe « Envoyée ».
-->

---
layout: thanks
glow: top
---

<div text-sm op50 tracking-widest uppercase mb-4>Merci</div>

<img src="/cliprr-logo.svg" h-14 alt="cliprr" />

<div op50 text-xl mt-6>
TikTok × Tinder pour trier · un bouton pour clipper, même hors ligne
</div>

<div mt-10 flex="~ gap-2 wrap">
  <div class="chip"><div i-ph-question-duotone text-blue-600 /> Questions</div>
</div>

<!--
Merci. Je suis disponible pour vos questions.
-->
