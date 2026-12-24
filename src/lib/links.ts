// src/lib/links.ts
// Content for the link list. Edit this file to add or change links, no UI code needed.
import {asset} from '$app/paths';
import type {AssetPath} from '$app/types';
import type {ProjectLink, SocialLink} from './types.js';

type IconAsset = Extract<AssetPath, `icons/${string}`>;

const icon = (path: IconAsset): string => asset(path);

/** Social links shown before the projects */
export const primaryLinks: SocialLink[] = [
  {title: 'GitHub', url: 'https://github.com/krugou', icon: icon('icons/github.svg')},
  {
    title: 'Instagram',
    url: 'https://www.instagram.com/krugou/',
    icon: icon('icons/instagram.svg'),
  },
  {
    title: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aleksi-nokelainen-3706b7259/',
    icon: icon('icons/linkedin.svg'),
  },
];

/** Project shown on its own above the accordion */
export const featuredProject: ProjectLink = {
  title: 'AuroraWatcher',
  url: 'https://krugou.github.io/aurorawatcher/',
  icon: icon('icons/aurorawatcher.png'),
  repo: 'https://github.com/Krugou/aurorawatcher',
  description: {
    en: 'Aurora forecasts, magnetic data and live observatory cameras for Finland, with a Discord bot.',
    fi: 'Revontuliennusteet, magneettikenttädata ja observatorioiden livekamerat Suomesta sekä Discord-botti.',
  },
  tags: ['React', 'TypeScript', 'Vite', 'Discord bot'],
};

/** Personal project websites listed in the accordion */
export const projects: ProjectLink[] = [
  {
    title: 'The Immigrants',
    url: 'https://krugou.github.io/theimmigrantsgame/',
    icon: icon('icons/theimmigrantsgame.png'),
    repo: 'https://github.com/Krugou/theimmigrantsgame',
    description: {
      en: 'Event-driven incremental game: grow a population from caves to space stations.',
      fi: 'Tapahtumavetoinen kasvatuspeli: kasvata väestöä luolista avaruusasemille.',
    },
    tags: ['Next.js', 'React', 'Firebase'],
  },
  {
    title: 'Swim',
    url: 'https://krugou.github.io/swim/fi/',
    icon: icon('icons/swim.png'),
    repo: 'https://github.com/Krugou/swim',
    description: {
      en: 'Live reservation schedules for Espoo swimming halls, so you can see when a pool is free.',
      fi: 'Espoon uimahallien varaustilanne livenä, jotta näet milloin allas on vapaana.',
    },
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'Bensa',
    url: 'https://krugou-bensa.web.app/fi',
    icon: icon('icons/bensa.png'),
    repo: 'https://github.com/Krugou/bensa',
    description: {
      en: 'Real-time fuel prices for the Helsinki region with a station map and price history.',
      fi: 'Pääkaupunkiseudun polttoaineiden hinnat reaaliajassa, asemakartta ja hintahistoria.',
    },
    tags: ['React', 'Firebase', 'Puppeteer'],
  },
  {
    title: 'Tuntipalkkalaskuri',
    url: 'https://krugou.github.io/tuntipalkkalaskuri/',
    icon: icon('icons/tuntipalkkalaskuri.png'),
    repo: 'https://github.com/Krugou/tuntipalkkalaskuri',
    description: {
      en: 'Hourly wage calculator with Finnish net-pay estimates. Installable and works offline.',
      fi: 'Tuntipalkkalaskuri suomalaisilla nettopalkka-arvioilla. Asennettava ja toimii offline-tilassa.',
    },
    tags: ['Svelte', 'TypeScript', 'PWA'],
  },
  {
    title: 'Aquatic Harvesting',
    url: 'https://krugou.github.io/aquaticharvesting/',
    icon: icon('icons/aquaticharvesting.png'),
    repo: 'https://github.com/Krugou/aquaticharvesting',
    description: {
      en: 'Browser game about clearing overgrown lakes with a harvesting boat and upgrading your fleet.',
      fi: 'Selainpeli, jossa raivataan umpeenkasvaneita järviä ruoppausveneellä ja päivitetään kalustoa.',
    },
    tags: ['Three.js', 'TypeScript', 'Game'],
  },
  {
    title: 'Tieliikenne Video Wall',
    url: 'https://krugou.github.io/tieliikennevideowall/?cities=vantaa%2Cespoo%2Chelsinki',
    icon: icon('icons/tieliikennevideowall.svg'),
    repo: 'https://github.com/Krugou/tieliikennevideowall',
    description: {
      en: 'Full-screen wall of Finnish traffic cameras from Digitraffic, by city.',
      fi: 'Koko näytön seinä Digitrafficin liikennekameroista kaupungeittain.',
    },
    tags: ['React', 'Vite', 'Tailwind'],
  },
  {
    title: 'Saunatime',
    url: 'https://krugou.github.io/saunatime/',
    icon: icon('icons/saunatime.svg'),
    repo: 'https://github.com/Krugou/saunatime',
    description: {
      en: 'Average cost of a sauna session in Finland, calculated from spot electricity prices.',
      fi: 'Saunomisen keskimääräinen hinta Suomessa pörssisähkön hinnoista laskettuna.',
    },
    tags: ['TypeScript', 'Sauna'],
  },
  {
    title: 'Count Those Numbers',
    url: 'https://krugou.github.io/countthosenumbers/',
    icon: icon('icons/countthosenumbers.svg'),
    repo: 'https://github.com/Krugou/countthosenumbers',
    description: {
      en: 'Memory game where you remember and calculate number sequences, with 3D number visuals.',
      fi: 'Muistipeli, jossa muistat ja lasket lukujonoja, ja lukujen visualisointi on 3D-muotoinen.',
    },
    tags: ['React', 'TypeScript', 'Three.js'],
  },
  {
    title: 'Shoe Size Converter',
    url: 'https://krugou.github.io/shoesizecharter/',
    icon: icon('icons/shoesizecharter.svg'),
    repo: 'https://github.com/Krugou/shoesizecharter',
    description: {
      en: 'Converts shoe sizes between EU, US, UK, centimetres and inches.',
      fi: 'Muuntaa kenkäkoot EU-, US-, UK-, senttimetri- ja tuumakokojen välillä.',
    },
    tags: ['React', 'TypeScript', 'Material UI'],
  },
  {
    title: 'The Hunt for the Red Coffee Machine',
    url: 'https://thehuntfortheredcoffeemachine.web.app',
    icon: icon('icons/thehuntfortheredcoffeemachine.svg'),
    repo: 'https://github.com/Krugou/thehuntfortheredcoffeemachine',
    description: {
      en: 'Browser game about hunting down a missing red coffee machine, with 3D assets.',
      fi: 'Selainpeli, jossa etsitään kadonnutta punaista kahvikonetta, ja mukana on 3D-mallit.',
    },
    tags: ['JavaScript', 'Game'],
  },
  {
    title: 'The Hunt for the Red Coffee Machine 2',
    url: 'https://krugou.github.io/thehuntfortheredcoffeemachine2/',
    icon: icon('icons/thehuntfortheredcoffeemachine2.svg'),
    repo: 'https://github.com/Krugou/thehuntfortheredcoffeemachine2',
    description: {
      en: 'Sequel: the red coffee machine grew legs. Chase it up five floors, armed with a portafilter.',
      fi: 'Jatko: punainen kahvikone kasvoi jalat. Aja sitä viiden kerroksen läpi portafilter kädessä.',
    },
    tags: ['JavaScript', 'Three.js', 'Game'],
  },
  {
    title: 'Cosmos DB Schema Migration',
    url: 'https://krugou.github.io/nosqldatastructure/',
    icon: icon('icons/nosqldatastructure.svg'),
    repo: 'https://github.com/Krugou/nosqldatastructure',
    description: {
      en: 'Interactive 3D explanation of schema evolution in Azure Cosmos DB.',
      fi: 'Interaktiivinen 3D-selitys Azure Cosmos DB -tietokannan skeemamuutoksista.',
    },
    tags: ['Three.js', 'Azure Cosmos DB'],
  },
  {
    title: 'Coming Soon',
    url: 'https://krugou.github.io/comingsoon/',
    icon: icon('icons/comingsoon.svg'),
    repo: 'https://github.com/Krugou/comingsoon',
    description: {
      en: 'A "coming soon" page where the 3D text explodes on click, tap or keypress.',
      fi: 'Pian tulossa -sivu, jossa 3D-teksti räjähtää klikatessa, napauttaessa tai näppäintä painettaessa.',
    },
    tags: ['Three.js', 'NodeCG'],
  },
  {
    title: 'Vue Feature Lab',
    url: 'https://krugou.github.io/vuejs/',
    icon: icon('icons/vuejs.svg'),
    repo: 'https://github.com/Krugou/vuejs',
    description: {
      en: 'Interactive showcase of Vue 3 core features: refs, computed values, watchers and props.',
      fi: 'Interaktiivinen esittely Vue 3:n ydinominaisuuksista: refeistä, computed-arvoista, watchereista ja propseista.',
    },
    tags: ['Vue 3', 'JavaScript'],
  },
  {
    title: 'Easy Tailwind Animations',
    url: 'https://krugou.github.io/easytailwindanimations/',
    icon: icon('icons/easytailwindanimations.svg'),
    repo: 'https://github.com/Krugou/easytailwindanimations',
    description: {
      en: 'Animation playground with categorised Tailwind CSS animations you can copy.',
      fi: 'Animaatiopelikenttä, jossa on luokiteltuja Tailwind CSS -animaatioita kopioitaviksi.',
    },
    tags: ['Next.js', 'Tailwind'],
  },
  {
    title: 'Border & Shadows',
    url: 'https://krugou.github.io/bordershadows/',
    icon: icon('icons/bordershadows.svg'),
    repo: 'https://github.com/Krugou/bordershadows',
    description: {
      en: 'Showcase of advanced border and shadow effects built with Tailwind CSS.',
      fi: 'Esittely kehittyneistä reuna- ja varjotehosteista, tehty Tailwind CSS:llä.',
    },
    tags: ['React', 'Vite', 'Tailwind'],
  },
  {
    title: '3D Modeling and MR Apps',
    url: 'https://krugou.github.io/3DModelingAndMRApps/webBuild/',
    icon: icon('icons/3dmodelingandmrapps.svg'),
    repo: 'https://github.com/Krugou/3DModelingAndMRApps',
    description: {
      en: '3D model viewer and mixed reality app built with Three.js.',
      fi: '3D-mallien katselin ja sekoitetun todellisuuden sovellus, tehty Three.js:llä.',
    },
    tags: ['JavaScript', 'Three.js'],
  },
  {
    title: 'Music Maker',
    url: 'https://krugou.github.io/music-maker/',
    icon: icon('icons/musicmaker.svg'),
    repo: 'https://github.com/Krugou/music-maker',
    description: {
      en: 'Browser sound lab to shape bass, lead, keys and pad sounds and hear them in a beat. Learn songs in 3D, installable and works offline.',
      fi: 'Selainpohjainen äänilaboratorio bass-, lead-, keys- ja pad-äänien muokkaamiseen ja kuunteluun biitissä. Opi kappaleita 3D-näkymissä, asennettava ja toimii offline-tilassa.',
    },
    tags: ['React', 'Three.js', 'PWA'],
  },
  {
    title: 'Spatial Span',
    url: 'https://krugou.github.io/spatial-span/',
    icon: icon('icons/spatial-span.svg'),
    repo: 'https://github.com/Krugou/spatial-span',
    description: {
      en: 'Corsi block-tapping visuospatial memory game in English and Finnish.',
      fi: 'Corsi-palikkamuistipeli visuaalis-tilalliseen muistiin, englanniksi ja suomeksi.',
    },
    tags: ['TypeScript', 'Game', 'Memory'],
  },
  {
    title: 'Dual N-Back',
    url: 'https://krugou.github.io/dual-n-back/',
    icon: icon('icons/dual-n-back.svg'),
    repo: 'https://github.com/Krugou/dual-n-back',
    description: {
      en: 'Distraction-free Dual N-Back working-memory trainer in English and Finnish.',
      fi: 'Häiriötön Dual N-Back -työmuistiharjoittelija, englanniksi ja suomeksi.',
    },
    tags: ['TypeScript', 'Game', 'Memory'],
  },
  {
    title: 'Shift and Stroop',
    url: 'https://krugou.github.io/shift-and-stroop/',
    icon: icon('icons/shift-and-stroop.svg'),
    repo: 'https://github.com/Krugou/shift-and-stroop',
    description: {
      en: 'Fast browser trainer for Stroop interference and rule switching, in English and Finnish.',
      fi: 'Nopea selainharjoittelu Stroop-häiriölle ja sääntövaihdoille, englanniksi ja suomeksi.',
    },
    tags: ['TypeScript', 'Game', 'Cognition'],
  },
  {
    title: 'Minimal Solitaire',
    url: 'https://krugou.github.io/minimal-solitaire/',
    icon: icon('icons/minimal-solitaire.svg'),
    repo: 'https://github.com/Krugou/minimal-solitaire',
    description: {
      en: 'A clean, tactile Klondike Solitaire for the browser.',
      fi: 'Puhdas ja kosketeltava Klondike-pasianssi selaimeen.',
    },
    tags: ['TypeScript', 'Game', 'Cards'],
  },
  {
    title: 'Minimal FreeCell',
    url: 'https://krugou.github.io/minimal-freecell/',
    icon: icon('icons/minimal-freecell.svg'),
    repo: 'https://github.com/Krugou/minimal-freecell',
    description: {
      en: 'A sharp, fast FreeCell for the browser.',
      fi: 'Terävä ja nopea FreeCell-pasianssi selaimeen.',
    },
    tags: ['TypeScript', 'Game', 'Cards'],
  },
  {
    title: 'Alchemy Sort',
    url: 'https://krugou.github.io/alchemy-sort/',
    icon: icon('icons/alchemy-sort.svg'),
    repo: 'https://github.com/Krugou/alchemy-sort',
    description: {
      en: 'A cosy potion-sorting puzzle for the browser.',
      fi: 'Viihtyisä potionlajittelupeli selaimeen.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Unblock Escape',
    url: 'https://krugou.github.io/unblock-escape/',
    icon: icon('icons/unblock-escape.svg'),
    repo: 'https://github.com/Krugou/unblock-escape',
    description: {
      en: 'Sliding-block puzzle: clear the way and slide the orange block out.',
      fi: "Liukulohkopeli: raivaa tie ja liu'uta oranssi lohko ulos.",
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Circuit Flow',
    url: 'https://krugou.github.io/circuit-flow/',
    icon: icon('icons/circuit-flow.svg'),
    repo: 'https://github.com/Krugou/circuit-flow',
    description: {
      en: 'A calm circuit-routing puzzle on square and hex grids.',
      fi: 'Rauhallinen piirien reititys -pulma neliö- ja kuusikulmioruudukoilla.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Lights Out',
    url: 'https://krugou.github.io/lights-out/',
    icon: icon('icons/lights-out.svg'),
    repo: 'https://github.com/Krugou/lights-out',
    description: {
      en: 'A minimalist Lights Out logic puzzle with an optional color-chain mode.',
      fi: 'Minimalistinen Lights Out -logiikkapulma, jossa on valinnainen värisarjatila.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Gravity Golf',
    url: 'https://krugou.github.io/gravity-golf/',
    icon: icon('icons/gravity-golf.svg'),
    repo: 'https://github.com/Krugou/gravity-golf',
    description: {
      en: 'Golf in space: drag, release, and let gravity bend the shot into the hole.',
      fi: 'Golfia avaruudessa: vedä, päästä irti ja anna painovoiman taivuttaa lyönti reikään.',
    },
    tags: ['TypeScript', 'Game', 'Physics'],
  },
  {
    title: 'Orbit Jump',
    url: 'https://krugou.github.io/orbit-jump/',
    icon: icon('icons/orbit-jump.svg'),
    repo: 'https://github.com/Krugou/orbit-jump',
    description: {
      en: 'One-button arcade game: jump orbits, dodge debris, chain sparks.',
      fi: 'Yhden napin arcade-peli: hyppää kiertoradalta toiselle, väistä roskia ja ketjuta kipinöitä.',
    },
    tags: ['TypeScript', 'Game', 'Arcade'],
  },
  {
    title: 'Stack and Trim',
    url: 'https://krugou.github.io/stack-and-trim/',
    icon: icon('icons/stack-and-trim.svg'),
    repo: 'https://github.com/Krugou/stack-and-trim',
    description: {
      en: 'A hypnotic, minimalist isometric timing game.',
      fi: 'Hypnoottinen, minimalistinen isometrinen ajoituspeli.',
    },
    tags: ['TypeScript', 'Game'],
  },
  {
    title: 'Quiet Overhead Radar',
    url: 'https://krugou.github.io/quiet-overhead-radar/',
    icon: icon('icons/quiet-overhead-radar.svg'),
    repo: 'https://github.com/Krugou/quiet-overhead-radar',
    description: {
      en: 'A calm, dark radar of the aircraft above you, for Lively Wallpaper.',
      fi: 'Rauhallinen, tumma tutka yläpuolellasi lentävistä koneista Lively Wallpaper -taustakuvaksi.',
    },
    tags: ['TypeScript', 'Wallpaper', 'Canvas'],
  },
  {
    title: 'Brutalist Orrery',
    url: 'https://krugou.github.io/brutalist-orrery/',
    icon: icon('icons/brutalist-orrery.svg'),
    repo: 'https://github.com/Krugou/brutalist-orrery',
    description: {
      en: 'Real-time wireframe of the inner solar system for Lively Wallpaper.',
      fi: 'Reaaliaikainen lankamallinen sisäisen aurinkokunnan esitys Lively Wallpaper -taustakuvaksi.',
    },
    tags: ['TypeScript', 'Wallpaper', 'Canvas'],
  },
  {
    title: 'Text Horizon',
    url: 'https://krugou.github.io/text-horizon/',
    icon: icon('icons/text-horizon.svg'),
    repo: 'https://github.com/Krugou/text-horizon',
    description: {
      en: 'Calm text wallpaper for Lively: your recent GitHub commits drifting across matte black.',
      fi: 'Rauhallinen teksti-taustakuva Lively-ohjelmaan: viimeisimmät GitHub-commitit leijailevat mattamustalla.',
    },
    tags: ['TypeScript', 'Wallpaper'],
  },
  {
    title: 'Flow State Canvas',
    url: 'https://krugou.github.io/flow-state-canvas/',
    icon: icon('icons/flow-state-canvas.svg'),
    repo: 'https://github.com/Krugou/flow-state-canvas',
    description: {
      en: 'Quiet topographic ring print wallpaper for Lively Wallpaper.',
      fi: 'Hiljainen topografinen renkaskuviotaustakuva Lively Wallpaper -ohjelmaan.',
    },
    tags: ['TypeScript', 'Wallpaper', 'Canvas'],
  },
  {
    title: 'Live Aurora Canvas',
    url: 'https://krugou.github.io/live-aurora-canvas/',
    icon: icon('icons/live-aurora-canvas.svg'),
    repo: 'https://github.com/Krugou/live-aurora-canvas',
    description: {
      en: 'Northern lights wallpaper for Lively, driven by live NOAA space weather and local cloud cover.',
      fi: 'Revontulitaustakuva Lively-ohjelmaan, ohjattuna NOAA:n avaruussäätiedoilla ja paikallisella pilvisyydellä.',
    },
    tags: ['TypeScript', 'Wallpaper', 'Canvas'],
  },
  {
    title: 'Element Sand',
    url: 'https://krugou.github.io/element-sand/',
    icon: icon('icons/element-sand.svg'),
    repo: 'https://github.com/Krugou/element-sand',
    description: {
      en: 'A soothing falling-sand sandbox built with Vite, TypeScript and Canvas.',
      fi: 'Rauhoittava putoavan hiekan hiekkalaatikko, tehty Viten, TypeScriptin ja Canvasin avulla.',
    },
    tags: ['TypeScript', 'Vite', 'Canvas'],
  },
  {
    title: 'Calm Signal Field',
    url: 'https://krugou.github.io/calm-signal-field/',
    icon: icon('icons/calm-signal-field.svg'),
    repo: 'https://github.com/Krugou/calm-signal-field',
    description: {
      en: 'Dark topographic, audio-reactive wallpaper for Lively Wallpaper.',
      fi: 'Tumma topografinen, ääneen reagoiva taustakuva Lively Wallpaper -ohjelmaan.',
    },
    tags: ['TypeScript', 'Wallpaper', 'Audio'],
  },
  {
    title: 'Quiet Mission Control',
    url: 'https://krugou.github.io/quiet-mission-control/',
    icon: icon('icons/quiet-mission-control.svg'),
    repo: 'https://github.com/Krugou/quiet-mission-control',
    description: {
      en: 'A calm wireframe wallpaper for Lively Wallpaper: CPU, RAM, GPU and the current track.',
      fi: 'Rauhallinen lankamallinen taustakuva Lively Wallpaperiin: prosessori, muisti, näytönohjain ja nykyinen kappale.',
    },
    tags: ['TypeScript', 'Wallpaper'],
  },
  {
    title: 'Brutalist Ambient Weather',
    url: 'https://krugou.github.io/brutalist-ambient-weather/',
    icon: icon('icons/brutalist-ambient-weather.svg'),
    repo: 'https://github.com/Krugou/brutalist-ambient-weather',
    description: {
      en: 'Calm terminal-style weather wallpaper for Lively Wallpaper.',
      fi: 'Rauhallinen terminaalityylinen säätaustakuva Lively Wallpaperiin.',
    },
    tags: ['TypeScript', 'Wallpaper'],
  },
  {
    title: 'Desk Planner',
    url: 'https://krugou.github.io/desk-planner/',
    icon: icon('icons/desk-planner.svg'),
    repo: 'https://github.com/Krugou/desk-planner',
    description: {
      en: 'Plan your desk and room in 3D: drop in glTF scans, test layouts, check monitor angles and standing desk clearance.',
      fi: 'Suunnittele pöytä ja huone 3D:nä: lisää glTF-skannauksia, kokeile asetteluja, tarkista näyttökulmat ja seisomapöydän vapaa tila.',
    },
    tags: ['TypeScript', 'Three.js', '3D'],
  },
  {
    title: 'Ambient Status',
    url: 'https://krugou.github.io/ambient-status/',
    icon: icon('icons/ambient-status.svg'),
    repo: 'https://github.com/Krugou/ambient-status',
    description: {
      en: 'A calm, brutalist status board for a vertical second monitor.',
      fi: 'Rauhallinen, brutalistinen tilatietonäkymä pystysuoraan toiseen näyttöön.',
    },
    tags: ['JavaScript', 'Dashboard'],
  },
  {
    title: 'Weather Window',
    url: 'https://krugou.github.io/weather-window/',
    icon: icon('icons/weather-window.svg'),
    repo: 'https://github.com/Krugou/weather-window',
    description: {
      en: 'Get notified when a good window opens for aurora watching, yard work, commuting and more.',
      fi: 'Saat ilmoituksen, kun hyvä sää avautuu revontulten katseluun, pihatöihin, työmatkaan ja muuhun.',
    },
    tags: ['JavaScript', 'Weather'],
  },
];

/** Remaining social links, shown after the projects */
export const otherLinks: SocialLink[] = [
  {title: 'Threads', url: 'https://threads.net/krugou', icon: icon('icons/threads.svg')},
  {title: 'Twitter', url: 'https://x.com/krugou', icon: icon('icons/twitter.svg')},
  {
    title: 'Bluesky',
    url: 'https://bsky.app/profile/krugou.bsky.social',
    icon: icon('icons/bluesky.svg'),
  },
  {title: 'YouTube', url: 'https://www.youtube.com/@Krugou', icon: icon('icons/youtube.svg')},
];

/** Profile URLs for structured data (schema.org sameAs) */
export const sameAs: string[] = [...primaryLinks, ...otherLinks].map((link) => link.url);
