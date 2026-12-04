import type { Recipe } from '../types/recipe.types';
import { HERO_PREVIEW_RECIPE } from './heroPreviewRecipe';

export const SAMPLE_RECIPES: Recipe[] = [
  HERO_PREVIEW_RECIPE,
  {
    id: 'kremes-fokhagymas-csirke',
    title: 'Krémes fokhagymás csirke',
    subtitle: 'Aranybarnára pirított csirkemell friss zöldfűszerekkel és selymes mártással.',
    imageUrl: './images/recipes/creamy-chicken.jpg',
    imageAlt: 'Krémes fokhagymás csirke friss zöldfűszerekkel öntöttvas serpenyőben',
    category: 'lunch',
    prepMinutes: 25,
    baseServings: 2,
    isPublic: true,
    availableVariations: ['glutenFree', 'lactoseFree'],
    ingredients: [
      { id: 'chicken', name: 'Csirkemell filé', amount: 500, unit: 'g' },
      { id: 'cream', name: 'Főzőtejszín 20%', amount: 200, unit: 'ml' },
      { id: 'garlic', name: 'Fokhagymagerezd', amount: 2, unit: 'db' },
      { id: 'herbs', name: 'Friss zöldfűszerek (kakukkfű, petrezselyem)', amount: 1, unit: 'csokor' },
      { id: 'oil', name: 'Hidegen sajtolt olívaolaj', amount: 2, unit: 'ek' },
    ],
    steps: [
      {
        id: 'chk-1',
        instruction: 'Szeleteld fel a csirkemellet, sózd, borsozd, és pirítsd aranybarnára olívaolajon.',
        timerMinutes: 8,
      },
      {
        id: 'chk-2',
        instruction: 'Add hozzá a zúzott fokhagymát és a friss fűszereket, majd öntsd fel a tejszínnel.',
        timerMinutes: 7,
      },
      {
        id: 'chk-3',
        instruction: 'Lassú tűzön forrald össze, amíg a mártás krémesen bevonja a húst.',
        timerMinutes: 5,
      },
    ],
    variations: {
      glutenFree: {
        chefNote: 'Az étel természetesen gluténmentes, rizzsel vagy sült zöldséggel tálald.',
        ingredients: [
          { id: 'chicken', name: 'Csirkemell filé', amount: 500, unit: 'g' },
          { id: 'cream', name: 'Főzőtejszín 20%', amount: 200, unit: 'ml' },
          { id: 'garlic', name: 'Fokhagymagerezd', amount: 2, unit: 'db' },
          { id: 'herbs', name: 'Friss zöldfűszerek (kakukkfű, petrezselyem)', amount: 1, unit: 'csokor' },
          { id: 'oil', name: 'Hidegen sajtolt olívaolaj', amount: 2, unit: 'ek' },
        ],
      },
      lactoseFree: {
        chefNote: 'Laktózmentes tejszínnel alacsony lángon forrald be, hogy ne váljon szét.',
        ingredients: [
          { id: 'chicken', name: 'Csirkemell filé', amount: 500, unit: 'g' },
          { id: 'cream', name: 'Laktózmentes főzőtejszín 20%', amount: 200, unit: 'ml', isSwapped: true },
          { id: 'garlic', name: 'Fokhagymagerezd', amount: 2, unit: 'db' },
          { id: 'herbs', name: 'Friss zöldfűszerek (kakukkfű, petrezselyem)', amount: 1, unit: 'csokor' },
          { id: 'oil', name: 'Hidegen sajtolt olívaolaj', amount: 2, unit: 'ek' },
        ],
      },
    },
  },
  {
    id: 'citromos-mandulas-ricotta-pite',
    title: 'Citromos mandulás sütemény',
    subtitle: 'Könnyű vasárnapi desszert őrölt mandulával és friss rozmaringgal.',
    imageUrl: './images/recipes/lemon-almond-cake.jpg',
    imageAlt: 'Citromos mandulás sütemény friss rozmaringgal és citromszeletekkel kőtányéron',
    category: 'dessert',
    prepMinutes: 40,
    baseServings: 6,
    isPublic: true,
    availableVariations: ['glutenFree', 'sugarFree'],
    steps: [
      {
        id: 'cake-1',
        instruction:
          'Melegítsd elő a sütőt 175 fokra, és bélelj ki sütőpapírral egy 22 centis tortaformát.',
      },
      {
        id: 'cake-2',
        instruction:
          'Verd habosra a tojásokat az édesítővel, majd forgasd hozzá a citrom levét, reszelt héját, az őrölt mandulát és a szitált lisztet.',
      },
      {
        id: 'cake-3',
        instruction:
          'Öntsd a tésztát a formába, szórd meg finomra vágott rozmaringgal, és süsd aranybarnára.',
        timerMinutes: 28,
      },
    ],
    ingredients: [
      { id: 'almond', name: 'Őrölt blansírozott mandula', amount: 180, unit: 'g' },
      { id: 'flour', name: 'Finom búzaliszt', amount: 80, unit: 'g' },
      { id: 'sugar', name: 'Nádcukor', amount: 120, unit: 'g' },
      { id: 'egg', name: 'Tanyasi tojás', amount: 3, unit: 'db' },
      { id: 'lemon', name: 'Kezeletlen citrom leve és héja', amount: 1, unit: 'db' },
    ],
    variations: {
      glutenFree: {
        chefNote: 'A rizslisztet szitáld bele a mandulához, hogy levegős maradjon a tészta.',
        ingredients: [
          { id: 'almond', name: 'Őrölt blansírozott mandula', amount: 180, unit: 'g' },
          { id: 'flour', name: 'Finom fehér rizsliszt', amount: 80, unit: 'g', isSwapped: true },
          { id: 'sugar', name: 'Nádcukor', amount: 120, unit: 'g' },
          { id: 'egg', name: 'Tanyasi tojás', amount: 3, unit: 'db' },
          { id: 'lemon', name: 'Kezeletlen citrom leve és héja', amount: 1, unit: 'db' },
        ],
      },
      sugarFree: {
        chefNote: 'Eritrittel sütve öt perccel hamarabb ellenőrizd tűpróbával.',
        ingredients: [
          { id: 'almond', name: 'Őrölt blansírozott mandula', amount: 180, unit: 'g' },
          { id: 'flour', name: 'Finom búzaliszt', amount: 80, unit: 'g' },
          { id: 'sugar', name: 'Porított eritrit', amount: 130, unit: 'g', isSwapped: true },
          { id: 'egg', name: 'Tanyasi tojás', amount: 3, unit: 'db' },
          { id: 'lemon', name: 'Kezeletlen citrom leve és héja', amount: 1, unit: 'db' },
        ],
      },
    },
  },
  {
    id: 'sult-paprikas-csicseriborso-ragu',
    title: 'Sült kápia paprikás csicseriborsó ragu',
    subtitle: 'Füstölt fűszerpaprikával, kakukkfűvel és pirított tökmaggal.',
    imageUrl: './images/recipes/roasted-pepper-ragu.jpg',
    imageAlt: 'Sült kápia paprikás csicseriborsó ragu tökmaggal és kakukkfűvel tálban',
    category: 'dinner',
    prepMinutes: 30,
    baseServings: 4,
    isPublic: true,
    availableVariations: ['vegan', 'dairyFree', 'eggFree', 'glutenFree'],
    steps: [
      {
        id: 'ragu-1',
        instruction:
          'Vágd csíkokra a kápia paprikát, és pirítsd meg a választott zsiradékon kakukkfűvel illatosítva.',
        timerMinutes: 8,
      },
      {
        id: 'ragu-2',
        instruction:
          'Add hozzá a kockázott paradicsomot és a leszűrt csicseriborsót, majd fedő alatt főzd össze sűrű raguvá.',
        timerMinutes: 15,
      },
      {
        id: 'ragu-3',
        instruction: 'Ízesítsd frissen őrölt borssal, és tálaláskor szórd meg pirított tökmaggal.',
      },
    ],
    ingredients: [
      { id: 'chickpea', name: 'Főtt csicseriborsó', amount: 400, unit: 'g' },
      { id: 'pepper', name: 'Kápia paprika', amount: 3, unit: 'db' },
      { id: 'tomato', name: 'Hámozott kockázott paradicsom', amount: 400, unit: 'g' },
      { id: 'butter', name: 'Vaj a pirításhoz', amount: 25, unit: 'g' },
    ],
    variations: {
      vegan: {
        chefNote: 'Hidegen sajtolt olívaolajjal teljesen növényi és teltebb ízű marad.',
        ingredients: [
          { id: 'chickpea', name: 'Főtt csicseriborsó', amount: 400, unit: 'g' },
          { id: 'pepper', name: 'Kápia paprika', amount: 3, unit: 'db' },
          { id: 'tomato', name: 'Hámozott kockázott paradicsom', amount: 400, unit: 'g' },
          { id: 'butter', name: 'Extra szűz olívaolaj', amount: 30, unit: 'ml', isSwapped: true },
        ],
      },
      dairyFree: {
        chefNote: 'A vaj helyett olívaolajon indítsd a hagymát és a fokhagymát.',
        ingredients: [
          { id: 'chickpea', name: 'Főtt csicseriborsó', amount: 400, unit: 'g' },
          { id: 'pepper', name: 'Kápia paprika', amount: 3, unit: 'db' },
          { id: 'tomato', name: 'Hámozott kockázott paradicsom', amount: 400, unit: 'g' },
          { id: 'butter', name: 'Extra szűz olívaolaj', amount: 30, unit: 'ml', isSwapped: true },
        ],
      },
      eggFree: {
        chefNote: 'Az alaprecept természetes módon tojásmentes.',
        ingredients: [
          { id: 'chickpea', name: 'Főtt csicseriborsó', amount: 400, unit: 'g' },
          { id: 'pepper', name: 'Kápia paprika', amount: 3, unit: 'db' },
          { id: 'tomato', name: 'Hámozott kockázott paradicsom', amount: 400, unit: 'g' },
          { id: 'butter', name: 'Vaj a pirításhoz', amount: 25, unit: 'g' },
        ],
      },
      glutenFree: {
        chefNote: 'Kenyér helyett főtt kölessel vagy barna rizzsel tálald.',
        ingredients: [
          { id: 'chickpea', name: 'Főtt csicseriborsó', amount: 400, unit: 'g' },
          { id: 'pepper', name: 'Kápia paprika', amount: 3, unit: 'db' },
          { id: 'tomato', name: 'Hámozott kockázott paradicsom', amount: 400, unit: 'g' },
          { id: 'butter', name: 'Vaj a pirításhoz', amount: 25, unit: 'g' },
        ],
      },
    },
  },
  {
    id: 'vanilias-zabkasa-sult-kortevel',
    title: 'Sült körtés fahéjas zabkása',
    subtitle: 'Karamellizált körtével, pirított dióval és valódi vaníliával.',
    imageUrl: './images/recipes/pear-oatmeal.jpg',
    imageAlt: 'Sült körtés fahéjas zabkása pirított dióval kézműves kerámiatálban',
    category: 'breakfast',
    prepMinutes: 15,
    baseServings: 2,
    isPublic: true,
    availableVariations: ['lactoseFree', 'vegan', 'sugarFree'],
    steps: [
      {
        id: 'oats-1',
        instruction:
          'Kockázd fel a körtét, és egy száraz serpenyőben párold puhára csipet fahéjjal.',
        timerMinutes: 5,
      },
      {
        id: 'oats-2',
        instruction:
          'Főzd krémesre a zabpelyhet a választott tejjel vagy zabitallal lassú tűzön, folyamatos keverés mellett.',
        timerMinutes: 7,
      },
      {
        id: 'oats-3',
        instruction: 'Halmozd a tetejére a meleg körtét és a választott édesítőt, majd tálald azonnal.',
      },
    ],
    ingredients: [
      { id: 'oats', name: 'Nagy szemű zabpehely', amount: 120, unit: 'g' },
      { id: 'milk', name: 'Friss tej', amount: 350, unit: 'ml' },
      { id: 'pear', name: 'Érett körte', amount: 2, unit: 'db' },
      { id: 'honey', name: 'Akácméz', amount: 2, unit: 'ek' },
    ],
    variations: {
      lactoseFree: {
        chefNote: 'Laktózmentes tejjel édesebb lesz, így kevesebb méz is elegendő.',
        ingredients: [
          { id: 'oats', name: 'Nagy szemű zabpehely', amount: 120, unit: 'g' },
          { id: 'milk', name: 'Laktózmentes tej', amount: 350, unit: 'ml', isSwapped: true },
          { id: 'pear', name: 'Érett körte', amount: 2, unit: 'db' },
          { id: 'honey', name: 'Akácméz', amount: 1.5, unit: 'ek', isSwapped: true },
        ],
      },
      vegan: {
        chefNote: 'Cukrozatlan zabitallal és juharsziruppal krémes állagot ad.',
        ingredients: [
          { id: 'oats', name: 'Nagy szemű zabpehely', amount: 120, unit: 'g' },
          { id: 'milk', name: 'Cukrozatlan zabital', amount: 350, unit: 'ml', isSwapped: true },
          { id: 'pear', name: 'Érett körte', amount: 2, unit: 'db' },
          { id: 'honey', name: 'Juharszirup', amount: 2, unit: 'ek', isSwapped: true },
        ],
      },
      sugarFree: {
        chefNote: 'A sült körte természetes édessége fahéjjal kiegészítve önmagában is elég.',
        ingredients: [
          { id: 'oats', name: 'Nagy szemű zabpehely', amount: 120, unit: 'g' },
          { id: 'milk', name: 'Friss tej', amount: 350, unit: 'ml' },
          { id: 'pear', name: 'Érett körte', amount: 2, unit: 'db' },
          { id: 'honey', name: 'Őrölt ceyloni fahéj', amount: 1, unit: 'tk', isSwapped: true },
        ],
      },
    },
  },
  {
    id: 'mediterran-toltott-paprika',
    title: 'Mediterrán sült töltött paprika',
    subtitle: 'Zöldfűszeres barna rizzsel, sült zöldségekkel és olívaolajjal.',
    imageUrl: './images/recipes/stuffed-peppers.jpg',
    imageAlt: 'Mediterrán sült töltött paprika friss fűszerekkel kőtányéron',
    category: 'dinner',
    prepMinutes: 35,
    baseServings: 4,
    isPublic: true,
    availableVariations: ['glutenFree', 'vegan', 'dairyFree', 'eggFree'],
    steps: [
      {
        id: 'stf-1',
        instruction: 'Felezd el a paprikákat, távolítsd el a magházat, és kend meg őket vékonyan olívaolajjal.',
      },
      {
        id: 'stf-2',
        instruction: 'Keverd össze a főtt barna rizst a pirított cukkinivel, paradicsommal és friss fűszerekkel.',
        timerMinutes: 10,
      },
      {
        id: 'stf-3',
        instruction: 'Töltsd meg a paprikákat, és süsd 190 fokon puhára, amíg a szélük megpirul.',
        timerMinutes: 25,
      },
    ],
    ingredients: [
      { id: 'bell', name: 'Kaliforniai paprika', amount: 4, unit: 'db' },
      { id: 'rice', name: 'Főtt barna rizs', amount: 250, unit: 'g' },
      { id: 'zucchini', name: 'Kockázott cukkini', amount: 180, unit: 'g' },
      { id: 'feta', name: 'Morzsolt feta sajt', amount: 90, unit: 'g' },
    ],
    variations: {
      glutenFree: {
        chefNote: 'A barna rizs és a zöldségek természetesen gluténmentesek.',
        ingredients: [
          { id: 'bell', name: 'Kaliforniai paprika', amount: 4, unit: 'db' },
          { id: 'rice', name: 'Főtt barna rizs', amount: 250, unit: 'g' },
          { id: 'zucchini', name: 'Kockázott cukkini', amount: 180, unit: 'g' },
          { id: 'feta', name: 'Morzsolt feta sajt', amount: 90, unit: 'g' },
        ],
      },
      vegan: {
        chefNote: 'A feta helyett pirított dióval és sörélesztőpehellyel gazdagítsd a tölteléket.',
        ingredients: [
          { id: 'bell', name: 'Kaliforniai paprika', amount: 4, unit: 'db' },
          { id: 'rice', name: 'Főtt barna rizs', amount: 250, unit: 'g' },
          { id: 'zucchini', name: 'Kockázott cukkini', amount: 180, unit: 'g' },
          { id: 'feta', name: 'Durvára vágott pirított dió', amount: 60, unit: 'g', isSwapped: true },
        ],
      },
      dairyFree: {
        chefNote: 'Tejtermék nélkül olívaolajjal és friss bazsalikommal locsold meg tálaláskor.',
        ingredients: [
          { id: 'bell', name: 'Kaliforniai paprika', amount: 4, unit: 'db' },
          { id: 'rice', name: 'Főtt barna rizs', amount: 250, unit: 'g' },
          { id: 'zucchini', name: 'Kockázott cukkini', amount: 180, unit: 'g' },
          { id: 'feta', name: 'Durvára vágott pirított dió', amount: 60, unit: 'g', isSwapped: true },
        ],
      },
      eggFree: {
        chefNote: 'A recept alapból tojásmentes, a főtt rizs szépen összefogja a tölteléket.',
        ingredients: [
          { id: 'bell', name: 'Kaliforniai paprika', amount: 4, unit: 'db' },
          { id: 'rice', name: 'Főtt barna rizs', amount: 250, unit: 'g' },
          { id: 'zucchini', name: 'Kockázott cukkini', amount: 180, unit: 'g' },
          { id: 'feta', name: 'Morzsolt feta sajt', amount: 90, unit: 'g' },
        ],
      },
    },
  },
];
