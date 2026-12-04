import type { Recipe } from '../types/recipe.types';

export const HERO_PREVIEW_RECIPE: Recipe = {
  id: 'preview-toszkan-paradicsomos-penne',
  title: 'Toszkán tejszínes paradicsomos penne',
  subtitle: 'Sült koktélparadicsommal, friss bazsalikommal és érlelt sajttal.',
  imageUrl: './images/recipes/hero-pasta.jpg',
  imageAlt: 'Toszkán tejszínes paradicsomos penne friss bazsalikommal kerámiatálban',
  category: 'lunch',
  prepMinutes: 25,
  baseServings: 2,
  isPublic: true,
  videoEmbedUrl: 'https://www.youtube-nocookie.com/embed/bJUiWdM__Qw',
  availableVariations: ['glutenFree', 'lactoseFree'],
  steps: [
    {
      id: 'step-1',
      instruction:
        'Forralj enyhén sós vizet egy nagy fazékban, és főzd a választott penne tésztát haraphatóra.',
      timerMinutes: 9,
    },
    {
      id: 'step-2',
      instruction:
        'Közepes lángon melegítsd meg az olívaolajat, futtasd meg rajta a szeletelt fokhagymát, majd add hozzá a felezett koktélparadicsomot.',
      timerMinutes: 6,
    },
    {
      id: 'step-3',
      instruction:
        'Öntsd fel a tejszínnel, forgasd bele a reszelt sajtot és fél merőkanál tésztafőző vizet, majd rottyantsd össze selymesre.',
      timerMinutes: 3,
    },
    {
      id: 'step-4',
      instruction:
        'Forgasd a leszűrt tésztát a mártásba, és azonnal tálald friss bazsalikomlevelekkel.',
    },
  ],
  ingredients: [
    { id: 'pasta', name: 'Durum penne tészta', amount: 220, unit: 'g' },
    { id: 'tomato', name: 'Érett koktélparadicsom', amount: 250, unit: 'g' },
    { id: 'cream', name: 'Főzőtejszín 20%', amount: 150, unit: 'ml' },
    { id: 'cheese', name: 'Reszelt parmezán sajt', amount: 45, unit: 'g' },
    { id: 'garlic', name: 'Fokhagymagerezd', amount: 2, unit: 'db' },
    { id: 'olive-oil', name: 'Hidegen sajtolt olívaolaj', amount: 2, unit: 'ek' },
  ],
  variations: {
    glutenFree: {
      chefNote:
        'A barna rizs tésztát egy perccel rövidebb ideig főzd, és egy merőkanál főzővízzel keverd a mártásba.',
      ingredients: [
        { id: 'pasta', name: 'Barna rizs penne tészta', amount: 220, unit: 'g', isSwapped: true },
        { id: 'tomato', name: 'Érett koktélparadicsom', amount: 250, unit: 'g' },
        { id: 'cream', name: 'Főzőtejszín 20%', amount: 150, unit: 'ml' },
        { id: 'cheese', name: 'Reszelt parmezán sajt', amount: 45, unit: 'g' },
        { id: 'garlic', name: 'Fokhagymagerezd', amount: 2, unit: 'db' },
        { id: 'olive-oil', name: 'Hidegen sajtolt olívaolaj', amount: 2, unit: 'ek' },
      ],
    },
    lactoseFree: {
      chefNote:
        'A laktózmentes tejszínt alacsony lángon forgasd a paradicsomhoz, hogy selymes maradjon a szósz.',
      ingredients: [
        { id: 'pasta', name: 'Durum penne tészta', amount: 220, unit: 'g' },
        { id: 'tomato', name: 'Érett koktélparadicsom', amount: 250, unit: 'g' },
        {
          id: 'cream',
          name: 'Laktózmentes főzőtejszín 20%',
          amount: 150,
          unit: 'ml',
          isSwapped: true,
        },
        {
          id: 'cheese',
          name: 'Laktózmentes érlelt keménysajt',
          amount: 45,
          unit: 'g',
          isSwapped: true,
        },
        { id: 'garlic', name: 'Fokhagymagerezd', amount: 2, unit: 'db' },
        { id: 'olive-oil', name: 'Hidegen sajtolt olívaolaj', amount: 2, unit: 'ek' },
      ],
    },
  },
};
