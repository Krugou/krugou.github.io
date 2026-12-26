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
  category: 'other',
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
    category: 'games',
    details: {
      en: 'Start in the caves and grow your population through events, expand your territory and eventually colonise space.',
      fi: 'Aloita luolista, kasvata väestöäsi tapahtumien avulla, laajenna aluettasi ja asuta lopulta avaruus.',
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
    category: 'other',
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
    category: 'other',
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
    category: 'other',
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
    category: 'games',
    details: {
      en: 'Pilot a harvesting boat on overgrown lakes, sell each load at the harbour and buy upgrades, collector bots and ferries. 100 campaign lakes, then endless random ones.',
      fi: 'Ohjaa niittovenettä umpeenkasvaneilla järvillä, myy lastit satamassa ja osta päivityksiä, keräilybotteja ja lauttoja. Sata kampanjajärveä ja niiden jälkeen loputtomasti satunnaisia.',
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
    category: 'other',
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
    category: 'other',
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
    category: 'memory',
    details: {
      en: 'Remember and calculate number sequences that keep getting faster. Three difficulty levels and three visual styles, works on phones and desktops, playable offline, with your top 10 scores kept on the device.',
      fi: 'Muista ja laske lukujonoja, jotka nopeutuvat koko ajan. Kolme vaikeustasoa ja kolme tyyliä, toimii puhelimella ja tietokoneella myös offline-tilassa. Kymmenen parasta tulosta tallentuvat laitteelle.',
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
    category: 'other',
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
    category: 'games',
    details: {
      en: 'A VR game where you teleport around a campus and click a coffee machine.',
      fi: 'VR-peli, jossa teleporttaat ympäri kampusta ja klikkaat kahvinkeitintä.',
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
    category: 'games',
    details: {
      en: 'The same four floors are back, but now the machine runs. Play with keyboard and mouse, touch, VR or a gamepad.',
      fi: 'Samat neljä kerrosta palaavat, mutta nyt keitin juoksee karkuun. Pelaa näppäimistöllä ja hiirellä, kosketuksella, VR:llä tai peliohjaimella.',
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
    category: 'other',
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
    category: 'other',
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
    category: 'other',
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
    category: 'other',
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
    category: 'other',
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
    category: 'other',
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
    category: 'other',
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
    category: 'memory',
    details: {
      en: 'Watch the blocks light up and tap them back in the same order or backwards. You start with three blocks and can go longer as you succeed. Practice mode allows one replay per round.',
      fi: 'Katso, missä järjestyksessä palikat syttyvät, ja toista järjestys etu- tai takaperin. Aloitat kolmesta palikasta ja voit pidentää sarjaa onnistuessasi. Harjoittelutilassa sarjan voi katsoa kerran uudelleen.',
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
    category: 'memory',
    details: {
      en: 'Each trial lights a square and speaks a letter. React when the position or the letter matches the one N turns ago. Playable with the keys A and L.',
      fi: 'Joka kierroksella syttyy ruutu ja kuuluu kirjain. Reagoi, kun paikka tai kirjain on sama kuin N kierrosta sitten. Pelattavissa A- ja L-näppäimillä.',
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
    category: 'memory',
    details: {
      en: 'Two drills: answer the ink colour or the written word as the rule changes, and switch between naming a shape and telling odd from even. Measures your switch cost.',
      fi: 'Kaksi harjoitusta: vastaa musteen väri tai kirjoitettu sana säännön vaihtuessa, ja vaihtele muodon ja parillisuuden välillä. Mittaa sääntövaihdon hinnan.',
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
    category: 'games',
    details: {
      en: 'Klondike with draw 1 or draw 3, standard, Vegas or no scoring, unlimited undo, auto-complete and three table colours.',
      fi: 'Klondike yhden tai kolmen kortin jaolla, tavallisella, Vegas- tai ilman pisteytystä. Rajaton kumoaminen, automaattinen loppuunpeluu ja kolme pöydän väriä.',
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
    category: 'games',
    details: {
      en: 'Numbered deals from 1 to 1,000,000 that you can share as links, supermoves, unlimited undo and statistics.',
      fi: 'Numeroidut jaot 1–1 000 000, jotka voi jakaa linkkinä, monen kortin siirrot, rajaton kumoaminen ja tilastot.',
    },
    tags: ['TypeScript', 'Game', 'Cards'],
  },
  {
    title: "Krugou's Alchemy Sort",
    url: 'https://krugou.github.io/alchemy-sort/',
    icon: icon('icons/alchemy-sort.svg'),
    repo: 'https://github.com/Krugou/alchemy-sort',
    description: {
      en: 'A cosy potion-sorting puzzle for the browser.',
      fi: 'Viihtyisä potionlajittelupeli selaimeen.',
    },
    category: 'games',
    details: {
      en: 'Pour layered liquids until each bottle holds one colour. Eight modes, and every level is checked by a solver so it can always be finished.',
      fi: 'Kaada kerroksittaisia nesteitä, kunnes jokaisessa pullossa on yhtä väriä. Kahdeksan pelitilaa, ja ratkaisija on varmistanut, että jokainen kenttä voidaan läpäistä.',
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
    category: 'games',
    details: {
      en: '30 puzzles, from 3 moves to 36. Slide the blocks aside to get the orange one out, and match par for three stars.',
      fi: '30 pulmaa, 3–36 siirtoa. Siirrä lohkot sivuun, jotta oranssi pääsee ulos, ja yllä ihannetulokseen saadaksesi kolme tähteä.',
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
    category: 'games',
    details: {
      en: 'Turn tiles until every target gets power. Square and hex boards from 4×4 to 12×12, with optional move counter and timer.',
      fi: 'Kääntele laattoja, kunnes kaikki kohteet saavat virtaa. Neliö- ja kuusikulmiolautoja 4×4–12×12, halutessasi siirtolaskuri ja ajastin.',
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
    category: 'games',
    details: {
      en: 'Tapping a tile flips it and its neighbours; turn them all off. Levels from 3×3 to 6×6, hints and a colour chain mode.',
      fi: 'Napautus kääntää laatan ja sen naapurit; sammuta ne kaikki. Kentät 3×3–6×6, vihjeet ja värisarjatila.',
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
    category: 'games',
    details: {
      en: 'Ten hand-tuned holes, then endless generated ones, each solved by the computer before you see it.',
      fi: 'Kymmenen käsin viritettyä väylää ja sen jälkeen loputtomasti luotuja, jotka tietokone on ratkaissut ennen kuin näet ne.',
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
    category: 'games',
    details: {
      en: 'Jump outward ring by ring with one button, dodge red debris and chain sparks to raise the multiplier.',
      fi: 'Hyppää renkaalta ulommalle yhdellä napilla, väistä punaisia roskia ja ketjuta kipinöitä kertoimen kasvattamiseksi.',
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
    category: 'games',
    details: {
      en: 'Drop each sliding block onto the tower. The overhang is cut off, and perfect drops climb a chord scale.',
      fi: 'Pudota liukuva palikka tornin päälle. Yli jäävä osa leikkautuu pois, ja täydelliset pudotukset nousevat sointuasteikolla.',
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
    category: 'wallpapers',
    details: {
      en: 'Shows nearby aircraft around your chosen location, with adjustable search radius and accent colour. Install the package or paste the address into Lively.',
      fi: 'Näyttää lähistön lentokoneet valitsemasi sijainnin ympärillä, säädettävällä säteellä ja korostusvärillä. Asenna paketti tai liitä osoite Livelyyn.',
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
    category: 'wallpapers',
    details: {
      en: 'A top-down wireframe of the inner solar system in real time, with adjustable accent colour, orbit lines, labels and zoom.',
      fi: 'Sisäinen aurinkokunta ylhäältä reaaliajassa. Korostusväriä, ratoja, nimiä ja suurennusta voi säätää.',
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
    category: 'wallpapers',
    details: {
      en: 'Your recent GitHub commits or your own lines drift slowly towards the horizon. Hover a line to pause and brighten it.',
      fi: 'Viimeisimmät GitHub-commitit tai omat rivisi lipuvat hitaasti kohti horisonttia. Rivi pysähtyy ja kirkastuu, kun viet hiiren sen päälle.',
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
    category: 'wallpapers',
    details: {
      en: 'Your cursor leaves ripples and ink lines that build into a topographic print through the day and clear overnight.',
      fi: 'Kursori jättää väreitä ja musteviivoja, joista kertyy päivän aikana topografinen kuvio. Yöllä sivu tyhjenee.',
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
    category: 'wallpapers',
    details: {
      en: 'Northern lights that follow live NOAA space weather and the cloud cover at your location. No API keys needed.',
      fi: 'Revontulet, jotka seuraavat NOAA:n reaaliaikaista avaruussäätä ja sijaintisi pilvisyyttä. API-avaimia ei tarvita.',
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
    category: 'games',
    details: {
      en: 'Paint sand, water, oil, wood and fire and watch them react. No goals.',
      fi: 'Maalaa hiekkaa, vettä, öljyä, puuta ja tulta ja katso, miten ne reagoivat. Ei tavoitteita.',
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
    category: 'wallpapers',
    details: {
      en: 'Slow contour lines with rings that move to your music and terrain that parts around the cursor. Audio needs the packaged version.',
      fi: 'Hitaita korkeuskäyriä, joiden läpi renkaat liikkuvat musiikin tahdissa ja maasto väistää kursoria. Ääni vaatii pakettiversion.',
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
    category: 'wallpapers',
    details: {
      en: 'Wireframe columns for CPU, RAM and GPU load and the current track. System data needs the packaged version.',
      fi: 'Lankamallipylväät prosessorin, muistin ja näytönohjaimen kuormalle sekä nykyinen kappale. Järjestelmätiedot vaativat pakettiversion.',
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
    category: 'wallpapers',
    details: {
      en: 'Live weather as ASCII, the true position of the sun and moon, a clock and workday progress.',
      fi: 'Reaaliaikainen sää ASCII-grafiikkana, auringon ja kuun todellinen sijainti, kello ja työpäivän eteneminen.',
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
    category: 'other',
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
    category: 'other',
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
    category: 'other',
    tags: ['JavaScript', 'Weather'],
  },
  {
    title: 'Delta Matrix',
    url: 'https://krugou.github.io/delta-matrix/',
    icon: icon('icons/delta-matrix.svg'),
    repo: 'https://github.com/Krugou/delta-matrix',
    description: {
      en: 'A minimalist visual memory game in English and Finnish.',
      fi: 'Pelkistetty visuaalinen muistipeli englanniksi ja suomeksi.',
    },
    category: 'memory',
    details: {
      en: 'Rebuild a flashed pattern, or in Delta mode mark only the tiles that changed. Grids grow from 3×3 to 7×7.',
      fi: 'Rakenna välähtänyt kuvio uudelleen, tai merkitse Delta-tilassa vain muuttuneet ruudut. Ruudukko kasvaa 3×3:sta 7×7:ään.',
    },
    tags: ['TypeScript', 'Game', 'Memory'],
  },
  {
    title: '2048 Tactical',
    url: 'https://krugou.github.io/2048-tactical/',
    icon: icon('icons/2048-tactical.svg'),
    repo: 'https://github.com/Krugou/2048-tactical',
    description: {
      en: 'A crisp take on 2048 with an optional tactical mode, in English and Finnish.',
      fi: 'Terävä versio 2048:sta valinnaisella taktisella tilalla, englanniksi ja suomeksi.',
    },
    category: 'games',
    details: {
      en: 'Pure 2048, or a tactical mode where the board changes every ten moves with doubling cells and stones, and big merges earn an undo.',
      fi: 'Puhdas 2048 tai taktinen tila, jossa lauta muuttuu kymmenen siirron välein tuplausruutuineen ja kivineen, ja isot yhdistämiset antavat kumoamisen.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Minimal Sokoban',
    url: 'https://krugou.github.io/minimal-sokoban/',
    icon: icon('icons/minimal-sokoban.svg'),
    repo: 'https://github.com/Krugou/minimal-sokoban',
    description: {
      en: 'A clean crate-pushing puzzle in English and Finnish.',
      fi: 'Selkeä laatikontyöntöpulma englanniksi ja suomeksi.',
    },
    category: 'games',
    details: {
      en: '30 levels, each proven solvable by a solver that also sets the par. Unlimited undo, star ratings and saved progress.',
      fi: '30 kenttää, joista jokaisen ratkaisija on todistanut läpäistäväksi ja asettanut ihannetuloksen. Rajaton kumoaminen, tähtiarvosanat ja tallentuva eteneminen.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Zero-Guess Minesweeper',
    url: 'https://krugou.github.io/zero-guess-minesweeper/',
    icon: icon('icons/zero-guess-minesweeper.svg'),
    repo: 'https://github.com/Krugou/zero-guess-minesweeper',
    description: {
      en: 'Minesweeper where every board can be solved by logic alone.',
      fi: 'Miinaharava, jossa jokaisen laudan voi ratkaista pelkällä logiikalla.',
    },
    category: 'games',
    details: {
      en: 'No 50/50 guesses: a solver clears every board before you see it. Three sizes or a custom board, and speedrun times without flags.',
      fi: 'Ei 50/50-arvauksia: ratkaisija selvittää jokaisen laudan ennen kuin näet sen. Kolme kokoa tai oma lauta sekä liputtomat nopeusajat.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Pixel Logic',
    url: 'https://krugou.github.io/pixel-logic/',
    icon: icon('icons/pixel-logic.svg'),
    repo: 'https://github.com/Krugou/pixel-logic',
    description: {
      en: 'A nonogram (picross) puzzle in Finnish and English.',
      fi: 'Ruudukkologiikka eli nonogrammi suomeksi ja englanniksi.',
    },
    category: 'games',
    details: {
      en: '28 hand-drawn pictures from 5×5 to 15×15 plus a generator, all solvable by logic alone. Play relaxed or with three lives against the clock.',
      fi: '28 käsin piirrettyä kuvaa koossa 5×5–15×15 sekä generaattori, kaikki ratkaistavissa logiikalla. Pelaa rauhassa tai kolmella elämällä kelloa vastaan.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Word & Code',
    url: 'https://krugou.github.io/word-and-code/',
    icon: icon('icons/word-and-code.svg'),
    repo: 'https://github.com/Krugou/word-and-code',
    description: {
      en: 'A word ladder and a codebreaker in English and Finnish.',
      fi: 'Sanatikkaat ja koodinmurtopeli englanniksi ja suomeksi.',
    },
    category: 'games',
    details: {
      en: 'Change one letter at a time to reach the target word, or deduce a hidden symbol code. Daily and random puzzles, hints and statistics.',
      fi: 'Vaihda yksi kirjain kerrallaan kohdesanaan asti tai päättele piilotettu merkkikoodi. Päivän ja satunnaiset pulmat, vihjeet ja tilastot.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Signal Tuner',
    url: 'https://krugou.github.io/signal-tuner/',
    icon: icon('icons/signal-tuner.svg'),
    repo: 'https://github.com/Krugou/signal-tuner',
    description: {
      en: 'A calm oscilloscope puzzle in English and Finnish.',
      fi: 'Rauhallinen oskilloskooppipulma englanniksi ja suomeksi.',
    },
    category: 'games',
    details: {
      en: 'Turn the dials until your wave runs inside the target band and hold it there. Amplitude, harmonics, noise and drift arrive as you go.',
      fi: 'Kierrä säätimiä, kunnes aaltosi kulkee tavoitekaistan sisällä, ja pidä se siellä. Amplitudi, yliaalto, kohina ja ryömintä tulevat mukaan vähitellen.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
  {
    title: 'Transit Lines',
    url: 'https://krugou.github.io/transit-lines/',
    icon: icon('icons/transit-lines.svg'),
    repo: 'https://github.com/Krugou/transit-lines',
    description: {
      en: 'A calm, minimalist metro puzzle in English and Finnish.',
      fi: 'Rauhallinen, pelkistetty metropulma englanniksi ja suomeksi.',
    },
    category: 'games',
    details: {
      en: 'Draw metro lines between stations and keep platforms from overflowing. Every week brings a new train and an upgrade of your choice.',
      fi: 'Piirrä metrolinjoja asemien välille ja estä laitureita täyttymästä. Joka viikko saat uuden junan ja valitsemasi päivityksen.',
    },
    tags: ['TypeScript', 'Game', 'Puzzle'],
  },
];

/** Projects by category, in the order the groups are shown */
export const projectGroups = (['memory', 'games', 'wallpapers', 'other'] as const).map((id) => ({
  id,
  projects: projects.filter((project) => project.category === id),
}));

/** Groups that also have their own listing site, each in its own repository */
export const listingSites: Partial<Record<ProjectLink['category'], string>> = {
  memory: 'https://krugou.github.io/memory-games/',
  games: 'https://krugou.github.io/browser-games/',
  wallpapers: 'https://krugou.github.io/lively-wallpapers/',
};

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
