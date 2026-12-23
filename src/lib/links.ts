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
