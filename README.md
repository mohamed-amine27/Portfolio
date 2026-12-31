# Portfolio — Mohamed Amine Mannai, AI Engineer

Portfolio bilingue (français / anglais) avec une expérience 3D : Next.js 16, React 19, TypeScript, Tailwind CSS v4, Three.js et GSAP ScrollTrigger.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

## Contenu

Tous les textes sont dans **`src/lib/data.ts`**, en deux versions (`fr` et `en`). Le type `Content` oblige les deux langues à avoir les mêmes champs : un texte ajouté en français sans sa version anglaise est signalé par TypeScript.

## Langue

Le bouton FR/EN change la langue sans recharger la page et retient le choix. L'adresse prend `?lang=fr` ou `?lang=en` : envoyez `https://mohamed-mannai.vercel.app/?lang=en` à un recruteur anglophone.

## Expérience 3D : « Le signal »

Un seul canvas WebGL fixe derrière la page (`src/components/three/AgentScene.tsx`). L'orchestrateur et ses 11 agents voyagent entre des points d'ancrage placés dans la mise en page (`src/lib/sceneState.ts`) et changent de forme selon la section :

| Section | Ancrage | Forme |
|---|---|---|
| Accueil | `#hero-stage` | constellation MOKAI, agents survolables |
| Profil (4 rôles) | `#roles-stage` | tétraèdre : chaque sommet est un rôle, celui survolé s'allume |
| Expertise | `#expertise-stage` | 5 amas ; celui du domaine actif s'allume |
| MOKAI | `#mokai-stage` | récit en 4 étapes : analyse parallèle, synthèse, anneau de validation humaine, correction |
| Agent sinistres | `#claims-stage` | chaîne LangGraph linéaire ; la déclaration avance au scroll |
| Expérience | `#experience-stage` | trajectoire ascendante ; le stage en vue s'allume |
| Contact | `#contact-stage` | la constellation se reforme derrière la carte |

- **Rendu** : noyau en shader de Fresnel, halos additifs, champ de particules en profondeur ; sur ordinateur en thème sombre, bloom (`UnrealBloomPass`), vignettage et grain.
- **GSAP ScrollTrigger** : Expertise et MOKAI épinglés sur ordinateur (`gsap.matchMedia`), progression de la chaîne, rail de signal à gauche, apparition des titres.
- **Sans WebGL** : fond 2D d'origine (`NeuralBackground`), versions SVG de la constellation, des amas et de la chaîne, diagramme d'architecture MOKAI. Le contenu est complet dans tous les cas.
- **Mobile** : pas d'épinglage, 3D dans l'accueil et le contact seulement.
- **Accessibilité** : le canvas ne capte aucun clic, la scène reste fixe si les animations sont désactivées, et tout le contenu existe en HTML.

## CV

- Français : `public/CV_Mohamed_Amine_Mannai_FR.pdf`
- Anglais : `public/CV_Mohamed_Amine_Mannai_EN.pdf`

Remplacez ces fichiers en gardant le même nom.
