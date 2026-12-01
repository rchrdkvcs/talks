---
theme: default
title: cliprr — 200 clips par soir, un pouce
slug: cliprr
event: Développement mobile Flutter · Projet final
date: 2026-12-01
lang: fr
description: L'application Flutter qui transforme la revue de centaines de clips Twitch en un fil vertical façon TikTok, trié d'un swipe façon Tinder — avec des demandes de clip gardées hors ligne en SQLite.
status: ready
tags:
  - flutter
  - sqlite
  - changenotifier
  - offline-first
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
  <div class="chip"><div i-ph-database-duotone text-sky-600 /> SQLite</div>
  <div class="chip"><div i-ph-broadcast-duotone text-purple-600 /> ChangeNotifier</div>
  <div class="chip"><div i-logos-adonisjs-icon /> API AdonisJS</div>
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
Web AdonisJS · Vue · PostgreSQL · ffmpeg — un seul geste humain : décider.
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

[click] Côté technique : AdonisJS, Vue, PostgreSQL, ffmpeg. → Montrer vite fait
l'admin web : liste des clips, une page clip.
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

<div flex="~ gap-6 items-center" v-click="1">
  <img src="/screens/02-fil.jpg" alt="Fil de clips à valider" rounded-2xl class="ring-1 ring-black/10 shadow-xl" h-88 />
  <div>
    <div flex="~ gap-2 items-center" text-xl><div i-logos-tiktok-icon /> TikTok</div>
    <div op50 text-base mt-3>un clip plein écran,<br>le suivant d’un geste vertical</div>
  </div>
</div>

<div text-5xl op30 v-click="2">×</div>

<div flex="~ gap-6 items-center" v-click="2">
  <img src="/screens/11-swipe-explication.jpg" alt="Swipe à gauche pour rejeter, à droite pour valider" rounded-2xl class="ring-1 ring-black/10 shadow-xl" h-88 />
  <div>
    <div flex="~ gap-2 items-center" text-xl><div i-ph-heart-duotone text-rose-600 /> Tinder</div>
    <div op50 text-base mt-3 whitespace-nowrap>à droite : j’aime<br>à gauche : j’aime pas</div>
  </div>
</div>
</div>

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
    <div>Publiés</div><div op30>—</div><div op30>—</div>
    <div>Rejetés</div><div text-lime-600>repêche</div><div op30>—</div>
  </div>

  <div flex="~ col gap-3" mt-8 text-base>
    <div flex="~ gap-3 items-center" v-click><div i-ph-hand-tap-duotone text-blue-600 text-xl /> <span>Boutons équivalents à côté de la vidéo</span></div>
    <div flex="~ gap-3 items-center" v-click><div i-ph-arrow-counter-clockwise-duotone text-amber-600 text-xl /> <span>Retrait immédiat, retour du clip si le serveur refuse</span></div>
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

[click] La décision est appliquée tout de suite à l'écran ; si le serveur la
refuse, le clip revient à sa place avec le message d'erreur.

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
    <div op50 text-base mt-2>Enregistrée sur le téléphone, en SQLite, puis envoyée au serveur.</div>
  </div>
  <div v-click="3">
    <div flex="~ gap-3 items-center"><div i-ph-wifi-slash-duotone text-rose-600 text-2xl /> Même sans réseau</div>
    <div op50 text-base mt-2>C’est la donnée centrale de l’app : CRUD, recherche, filtre, synthèse — hors ligne.</div>
  </div>
</div>
</div>

<!--
Deuxième usage : quand je regarde moi-même un live.

[click] Le chat ne réagit pas toujours aux bons moments. Depuis la page Chaînes, le bouton « Clipper » dit au
serveur : clippe ça, maintenant.

[click] Chaque appui crée une demande de clip. Elle est d'abord enregistrée sur le
téléphone, en SQLite, puis envoyée au serveur.

[click] Même sans réseau. C'est la donnée centrale de
l'app : elle a son CRUD complet, sa recherche, son filtre, sa synthèse, et tout
ça fonctionne sans réseau.
-->

---
glow: left
---

# La donnée centrale : `ClipRequest`

<div grid="~ cols-[4fr_5fr] gap-12" mt-8>

<div flex="~ col gap-3" text-lg>
  <div><span font-mono text-blue-600>id</span> <span op50>· UUID v4 créé sur l’appareil</span></div>
  <div><span font-mono>channelLogin</span> <span op50>· chaîne Twitch</span></div>
  <div><span font-mono>requestedAt</span> <span op50>· moment visé</span></div>
  <div><span font-mono>note</span> <span op50>· ce qui s’est passé</span></div>
  <div><span font-mono>status</span> <span op50>· cycle de vie</span></div>
  <div><span font-mono>error</span> <span op50>· raison d’un refus</span></div>
  <div><span font-mono>createdAt / updatedAt</span> <span op50>· traçabilité</span></div>
</div>

<div>
  <div flex="~ col gap-4 items-start" text-lg mt-2>
    <div class="chip" p3 v-click="1"><div i-ph-circle-duotone text-amber-500 /> À envoyer <span op50 text-sm>· SQLite seul</span></div>
    <div i-ph-arrow-down-duotone op30 ml-6 v-click="2" />
    <div class="chip" p3 v-click="2"><div i-ph-paper-plane-tilt-duotone text-blue-600 /> Envoyée <span op50 text-sm>· POST accepté</span></div>
    <div i-ph-arrow-down-duotone op30 ml-6 v-click="3" />
    <div flex="~ gap-4" v-click="3">
      <div class="chip" p3><div i-ph-check-circle-duotone text-lime-600 /> Clip prêt</div>
      <div class="chip" p3><div i-ph-x-circle-duotone text-rose-600 /> Refusée <span op50 text-sm>· 422 + raison</span></div>
    </div>
  </div>
  <div op50 text-base mt-6 v-click="4">Modifiable tant que le serveur ne l’a pas prise.</div>
</div>
</div>

<!--
Le modèle métier : une ClipRequest. Son identifiant est un UUID généré sur le
téléphone — on verra pourquoi c'est important pour la synchro. Une chaîne, le
moment visé, une note en texte libre, et createdAt / updatedAt pour la
traçabilité.

Pas de champ artificiel : chaque champ sert au produit. Le statut suit le vrai
cycle de vie :

[click] « À envoyer » tant qu'elle n'existe que sur le téléphone,

[click] « Envoyée » quand le serveur l'a acceptée,

[click] puis « Clip prêt », ou « Refusée » avec la raison donnée par le serveur.

[click] On peut la modifier tant que le serveur ne l'a pas prise en charge.
-->

---
glow: right
---

# Les données descendent, les actions remontent

<div mt-10 flex="~ gap-3 items-center justify-center wrap" text-lg>
  <div class="chip" p3 v-click="1"><div i-ph-device-mobile-duotone text-blue-600 /> Page</div>
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div class="chip" p3 v-click="2"><div i-ph-broadcast-duotone text-purple-600 /> Contrôleur <span op50 text-sm>ChangeNotifier</span></div>
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div class="chip" p3 v-click="3"><div i-ph-stack-duotone text-amber-600 /> Repository</div>
  <div i-ph-arrow-right-duotone op30 v-click="4" />
  <div class="chip" p3 v-click="4"><div i-ph-database-duotone text-sky-600 /> SQLite</div>
  <div op30 v-click="4">/</div>
  <div class="chip" p3 v-click="4"><div i-ph-cloud-duotone text-lime-600 /> API REST</div>
</div>

<div grid="~ cols-2 gap-x-16 gap-y-7" mt-13 text-lg>
  <div flex="~ gap-3 items-start" v-click="1">
    <div i-ph-device-mobile-duotone text-blue-600 text-2xl flex-none />
    <div>
      <div font-mono text-base>lib/ui</div>
      <div op50 text-base mt-1>affiche l’état, transmet les gestes — aucun SQL, aucun appel HTTP</div>
    </div>
  </div>
  <div flex="~ gap-3 items-start" v-click="2">
    <div i-ph-broadcast-duotone text-purple-600 text-2xl flex-none />
    <div>
      <div font-mono text-base>lib/state</div>
      <div op50 text-base mt-1><code>loading · success · empty · error</code>, plus de notify après <code>dispose</code></div>
    </div>
  </div>
  <div flex="~ gap-3 items-start" v-click="3">
    <div i-ph-stack-duotone text-amber-600 text-2xl flex-none />
    <div>
      <div font-mono text-base>lib/data</div>
      <div op50 text-base mt-1>seul endroit où s’écrit le SQL ou part une requête</div>
    </div>
  </div>
  <div flex="~ gap-3 items-start" v-click="5">
    <div i-ph-tree-structure-duotone text-lime-600 text-2xl flex-none />
    <div>
      <div>Riverpod <span op50 text-base>comme injecteur</span></div>
      <div op50 text-base mt-1>crée et libère les ChangeNotifier, les recrée au changement de compte</div>
    </div>
  </div>
</div>

<!--
L'architecture en quatre couches.

[click] La page ne fait qu'afficher l'état du contrôleur et lui transmettre les gestes.
Aucune requête SQL ni aucun appel HTTP ne part d'une page.

[click] Le contrôleur est un ChangeNotifier. Il expose un état explicite — loading,
success, empty, error — et chaque état a un rendu visible. Il garde un drapeau
« disposed » : une opération asynchrone qui se termine après la fermeture
de l'écran ne notifie plus personne.

[click] Le repository est le seul endroit où on écrit du SQL ou où on appelle l'API.

[click] Derrière : SQLite pour les demandes de clip, l'API REST pour le reste.

[click] Riverpod sert uniquement d'injecteur : il crée les ChangeNotifier, les libère,
et recrée ceux qui dépendent de la session quand on change de compte. Les
contrôleurs restent de simples ChangeNotifier, testables sans interface.
-->

---
glow: left
---

# SQLite, la vérité sur l’appareil

<div grid="~ cols-2 gap-12" mt-8>

<div>

```sql
-- v1
CREATE TABLE clip_requests (...);
CREATE INDEX ... ON clip_requests (status);
CREATE INDEX ... ON clip_requests (requested_at);

-- v1 → v2 : migration réelle
ALTER TABLE clip_requests ADD COLUMN error TEXT;
CREATE TABLE channels_cache (...);
```

</div>

<div flex="~ col gap-6" text-lg>
  <div flex="~ gap-3 items-start" v-click>
    <div i-ph-magnifying-glass-duotone text-blue-600 text-2xl flex-none />
    <div>Recherche <span op50 text-base>· <code>LIKE</code> sur note et chaîne</span></div>
  </div>
  <div flex="~ gap-3 items-start" v-click>
    <div i-ph-funnel-duotone text-amber-600 text-2xl flex-none />
    <div>Filtre <span op50 text-base>· par statut, compteurs par puce</span></div>
  </div>
  <div flex="~ gap-3 items-start" v-click>
    <div i-ph-chart-bar-duotone text-lime-600 text-2xl flex-none />
    <div>Synthèse <span op50 text-base>· <code>COUNT … GROUP BY</code> : cette semaine, clips prêts, taux de réussite</span></div>
  </div>
  <div flex="~ gap-3 items-start" v-click>
    <div i-ph-lock-key-duotone text-purple-600 text-2xl flex-none />
    <div>Jeton <span op50 text-base>· Keychain / Keystore, jamais en clair</span></div>
  </div>
</div>
</div>

<!--
Pourquoi SQLite ? Les demandes sont des enregistrements structurés qu'on
recherche, filtre et compte. SQLite fait ça en SQL, avec des index, et garde
tout après redémarrage.

Le schéma est versionné avec une vraie migration v1 vers v2 : ajout de la
colonne « error » pour stocker la raison d'un refus serveur, et un cache des
chaînes. Cette migration est testée.

[click] Recherche en LIKE sur la note et la chaîne.

[click] Filtre par statut, avec un compteur sur chaque puce.

[click] La synthèse est calculée en SQL directement depuis la base, pas maintenue à
la main.

[click] Et le jeton de connexion n'est pas en base : il est dans le trousseau
sécurisé du téléphone.
-->

---
glow: top
---

# Ce qui distingue : la synchro hors ligne d’abord

<div mt-10 flex="~ gap-3 items-center justify-center wrap" text-lg>
  <div class="chip" p3 v-click="1"><div i-ph-hand-tap-duotone text-blue-600 /> Clipper</div>
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div class="chip" p3 v-click="2"><div i-ph-database-duotone text-sky-600 /> INSERT local</div>
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div class="chip" p3 v-click="3"><div i-ph-paper-plane-tilt-duotone text-amber-600 /> POST /channels/:id/clip</div>
  <div i-ph-arrow-right-duotone op30 v-click="4" />
  <div class="chip" p3 v-click="4"><div i-ph-arrows-clockwise-duotone text-lime-600 /> GET /moments/:id</div>
</div>

<div grid="~ cols-3 gap-10" mt-14 text-lg>
  <div v-click="5">
    <div i-ph-wifi-slash-duotone text-rose-600 text-3xl />
    <div mt-3>Panne réseau</div>
    <div op50 text-base mt-1>arrêt immédiat, rien ne change, la demande reste « À envoyer »</div>
  </div>
  <div v-click="6">
    <div i-ph-fingerprint-duotone text-purple-600 text-3xl />
    <div mt-3>Envoi en double</div>
    <div op50 text-base mt-1>l’UUID part avec la demande : le serveur ne crée qu’un clip</div>
  </div>
  <div v-click="7">
    <div i-ph-prohibit-duotone text-amber-600 text-3xl />
    <div mt-3>Refus 422</div>
    <div op50 text-base mt-1>raison enregistrée, affichée sur la fiche, bouton « Renvoyer »</div>
  </div>
</div>

<!--
La fonctionnalité technique qui distingue le projet : une API REST avec une
stratégie hors ligne d'abord.

[click] Quand j'appuie sur Clipper,

[click] la demande est d'abord écrite en SQLite.

[click] Ensuite seulement, on tente l'envoi au serveur, avec l'heure d'origine de
la demande.

[click] Puis on suit le moment jusqu'à ce que le clip soit prêt.

[click] Trois cas d'échec gérés. Panne réseau : on s'arrête, rien n'est perdu, la
demande repartira au retour dans l'app ou en tirant la liste.

[click] Envoi en double : l'UUID créé sur le téléphone sert de clé d'idempotence,
le serveur ne fabrique qu'un clip.

[click] Refus du serveur : la raison est stockée et affichée.

Le serveur n'est qu'une destination : SQLite reste la source de vérité.
-->

---
glow: right
---

# Difficulté : deux gestes sur le même écran

<div grid="~ cols-[2fr_3fr] gap-14 items-center" mt-6>

<img src="/screens/12-gestes-conflit.jpg" alt="Swipe horizontal et défilement vertical sur le même écran" rounded-2xl class="ring-1 ring-black/10 shadow-xl" h-95 mx-auto />

<div flex="~ col gap-7" text-lg>
  <div v-click>
    <div flex="~ gap-3 items-center"><div i-ph-warning-duotone text-amber-600 text-2xl /> Le problème</div>
    <div op50 text-base mt-2>Le fil défile à la verticale, la carte se swipe à l’horizontale, les onglets glissent aussi. Chaque widget volait le geste des autres.</div>
  </div>
  <div v-click>
    <div flex="~ gap-3 items-center"><div i-ph-wrench-duotone text-lime-600 text-2xl /> La solution</div>
    <div op50 text-base mt-2>La carte n’écoute que <code>onHorizontalDrag*</code> : l’arène des gestes laisse le vertical au fil. Les onglets se changent au toucher.</div>
  </div>
  <div v-click>
    <div flex="~ gap-3 items-center"><div i-ph-vibrate-duotone text-blue-600 text-2xl /> Le retour</div>
    <div op50 text-base mt-2>Seuil à 28 % de la largeur, vibration au franchissement, retour du clip si le serveur refuse.</div>
  </div>
</div>
</div>

<!--
Une difficulté rencontrée : la gestion des gestes.

[click] Sur le fil, il y a trois gestes concurrents : le défilement vertical d'un clip à
l'autre, le swipe horizontal pour décider, et les onglets en haut. Au début,
chaque widget volait le geste des autres : un swipe un peu diagonal faisait
défiler au lieu de rejeter.

[click] La solution : la carte n'écoute que les drags horizontaux. Dans l'arène des
gestes de Flutter, le vertical reste donc au PageView. Les onglets se changent
au toucher, pas au glissement.

[click] Côté ressenti : un seuil à 28 % de la largeur, une vibration quand on le
franchit, et si le serveur refuse la décision, le clip revient à sa place.
-->

---
glow: bottom
---

# Comment je l’ai vérifié

<div grid="~ cols-[max-content_min-content_auto] gap-x-5 gap-y-6 items-center" mt-10 text-lg>
  <div i-ph-check-circle-duotone text-lime-600 text-2xl v-click="1" />
  <div i-ph-arrow-right-duotone op30 v-click="1" />
  <div v-click="1"><code>flutter analyze</code> <span op50>· aucun problème</span></div>

  <div i-ph-flask-duotone text-blue-600 text-2xl v-click="2" />
  <div i-ph-arrow-right-duotone op30 v-click="2" />
  <div v-click="2"><code>flutter test</code> · 46 tests <span op50>· modèle, SQLite et migration, synchro, contrôleurs, widgets</span></div>

  <div i-ph-device-mobile-camera-duotone text-purple-600 text-2xl v-click="3" />
  <div i-ph-arrow-right-duotone op30 v-click="3" />
  <div v-click="3">3 tests d’intégration <span op50>· parcours hors ligne, connecté, et serveur coupé en plein test</span></div>

  <div i-ph-clipboard-text-duotone text-amber-600 text-2xl v-click="4" />
  <div i-ph-arrow-right-duotone op30 v-click="4" />
  <div v-click="4">Recette manuelle <span op50>· 12 étapes sur l’APK release + scénario d’échec contrôlé</span></div>

  <div i-logos-android-icon text-2xl v-click="5" />
  <div i-ph-arrow-right-duotone op30 v-click="5" />
  <div v-click="5">APK release signé <span op50>· clé de diffusion hors du dépôt</span></div>
</div>

<!--
Côté qualité :

[click] flutter analyze sans aucun problème,

[click] 46 tests unitaires et de widgets — dont la migration SQLite et tous les
cas de synchro.

[click] Trois tests d'intégration sur appareil, dont un qui coupe vraiment le serveur
en plein milieu d'une demande, puis le relance, et vérifie que rien n'est perdu.

[click] Une recette manuelle de douze étapes sur l'APK release,

[click] et l'APK est signé avec ma propre clé, qui n'est pas dans le dépôt.
-->

---
layout: center
glow: left
class: text-center
---

<div op50 text-sm tracking-widest uppercase mb-6>Une limite réelle</div>

<div text-3xl leading-normal>
Le serveur ne garde que <span text-rose-600>~2 minutes</span> du stream.
</div>

<div op50 text-xl mt-8 max-w-180 mx-auto v-click>
Une demande hors ligne envoyée trop tard est refusée : elle reste visible et renvoyable, mais le moment est perdu.
Le hors ligne protège d’une coupure, il ne permet pas de clipper après coup.
</div>

<!--
Un compromis assumé : le serveur ne garde qu'environ deux minutes du stream en
mémoire tampon.

[click] Une demande faite hors ligne qui ne part qu'après ce délai est
refusée avec « Demande trop ancienne ». Elle n'est pas perdue, mais le moment,
lui, l'est. Le mode hors ligne sert à encaisser une coupure, pas à clipper
après coup.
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
DÉMO — iPhone en recopie d'écran sur le projecteur

Avant le talk : app connectée au serveur (joignable depuis l'iPhone), quelques
clips dans « À valider », aucune demande de clip en base, iPhone recopié,
mode avion PAS encore activé.

[click] Partie 1 — le tri (30 s, connecté)
1. Ouvrir l'app sur le fil « À valider ». Défiler verticalement : clip suivant.
2. Swipe à droite → validé (toast). Swipe à gauche → rejeté.
3. « Détails » sur un clip : titre, hashtags, transcription. Fermer.

[click] Partie 2 — les demandes de clip, sans réseau (1 min 30)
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
TikTok × Tinder pour trier · SQLite et synchro hors ligne pour clipper
</div>

<div mt-10 flex="~ gap-2 wrap">
  <div class="chip"><div i-ph-question-duotone text-blue-600 /> Questions</div>
</div>

<!--
Merci. Je suis disponible pour vos questions — architecture, synchro, ou le
côté serveur de cliprr.
-->
