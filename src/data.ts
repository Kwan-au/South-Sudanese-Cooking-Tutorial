import { Recipe } from './types';

export const SOUTH_SUDANESE_RECIPES: Recipe[] = [
  {
    id: 'kudra-mafraka',
    name: 'Kudra Mafraka',
    traditionalName: 'كدرة مفركة / Jute Leaf & Peanut Stew',
    description: 'Perhaps the most beloved green stew in South Sudan. Made from fresh jute leaves (known as Molokhia or Kudra), whisked to a velvety smooth consistency with a traditional wooden "mafraka" tool, and enriched with savory peanut paste and sizzling garlic.',
    category: 'stew',
    prepTime: 15,
    cookTime: 25,
    difficulty: 'Medium',
    servings: 4,
    imageUrl: 'https://picsum.photos/seed/kudra/800/600', // We will generate or replace this
    equipment: ['Mafraka (Traditional wooden whisk) or immersion blender', 'Heavy cooking pot', 'Small pan for tempering garlic'],
    ingredients: [
      { name: 'Fresh Jute Leaves (Molokhia)', quantity: '500', unit: 'g', traditionalName: 'Kudra', substitute: 'Fresh Spinach or Collard Greens', category: 'greens' },
      { name: 'Natural Peanut Paste / Butter (Unsweetened)', quantity: '4', unit: 'tbsp', traditionalName: 'Maku / Komal', substitute: 'Smooth natural peanut butter', category: 'nuts-oils' },
      { name: 'Garlic', quantity: '6', unit: 'cloves', traditionalName: 'Tom', category: 'spices' },
      { name: 'Baking Soda', quantity: '0.5', unit: 'tsp', traditionalName: 'Magadi / Kombo substitute', substitute: 'Traditional wood-ash lye filtrate (Kombo)', category: 'other' },
      { name: 'Beef or Lamb Stock', quantity: '3', unit: 'cups', traditionalName: 'Shorba', category: 'other' },
      { name: 'Dry Coriander Powder', quantity: '1', unit: 'tbsp', traditionalName: 'Kusbara', category: 'spices' },
      { name: 'Salt & Black Pepper', quantity: 'To taste', unit: '', category: 'spices' },
      { name: 'Vegetable Oil', quantity: '2', unit: 'tbsp', traditionalName: 'Zeyt', category: 'nuts-oils' }
    ],
    steps: [
      {
        id: 1,
        title: 'Prepare the Kudra Greens',
        instruction: 'Thoroughly wash the fresh jute leaves. Remove the tough stems, keeping only the tender green leaves. Finely shred or chop them on a cutting board.',
        videoSlideText: 'Step 1: Wash and pluck 500g of fresh jute leaves. Finely shred them. If using spinach, chop it very finely.',
        durationSeconds: 15,
        visualAnimationType: 'chop',
        soundType: 'chop',
        activeIngredients: ['Fresh Jute Leaves (Molokhia)'],
        activeEquipment: ['Heavy cooking pot']
      },
      {
        id: 2,
        title: 'Simmer the Greens in Stock',
        instruction: 'Bring 3 cups of stock to a boil in a heavy pot. Add the chopped leaves and 1/2 tsp of baking soda (to preserve the vibrant green color and soften the leaves). Reduce heat and simmer for 10 minutes.',
        videoSlideText: 'Step 2: Pour 3 cups of beef stock into the pot, bring to a boil, and add the shredded greens and a pinch of baking soda.',
        durationSeconds: 20,
        visualAnimationType: 'boil',
        soundType: 'boil',
        activeIngredients: ['Beef or Lamb Stock', 'Fresh Jute Leaves (Molokhia)', 'Baking Soda'],
        activeEquipment: ['Heavy cooking pot']
      },
      {
        id: 3,
        title: 'Whisk with the Mafraka',
        instruction: 'Using a traditional wooden mafraka (whisk) held between your palms, rub your hands back and forth rapidly to spin the whisk and break the leaves down until the stew is slimy and velvety smooth. (An immersion blender on low can substitute).',
        videoSlideText: 'Step 3: Whisk the greens vigorously using a wooden mafraka or hand blender until smooth and gelatinous.',
        durationSeconds: 25,
        visualAnimationType: 'stir',
        soundType: 'bell',
        activeIngredients: [],
        activeEquipment: ['Mafraka (Traditional wooden whisk) or immersion blender']
      },
      {
        id: 4,
        title: 'Incorporate the Peanut Paste',
        instruction: 'Ladle a cup of the hot broth into a separate bowl containing 4 tbsp of natural peanut paste. Stir until it forms a smooth, rich cream. Slowly pour this mixture back into the simmering stew while stirring continuously.',
        videoSlideText: 'Step 4: Dilute 4 tbsp of peanut paste with a ladle of warm broth, then stir it back into the pot.',
        durationSeconds: 20,
        visualAnimationType: 'pour',
        soundType: 'pour',
        activeIngredients: ['Natural Peanut Paste / Butter (Unsweetened)'],
        activeEquipment: ['Heavy cooking pot']
      },
      {
        id: 5,
        title: 'Sizzle the Garlic Tempering (Ta\'aleya)',
        instruction: 'In a small frying pan, heat 2 tbsp of oil over medium-high heat. Add minced garlic and dry coriander. Fry until golden brown and intensely fragrant (about 1-2 minutes).',
        videoSlideText: 'Step 5: Fry 6 cloves of minced garlic and 1 tbsp of dry coriander in oil until golden brown.',
        durationSeconds: 15,
        visualAnimationType: 'sizzle',
        soundType: 'sizzle',
        activeIngredients: ['Garlic', 'Dry Coriander Powder', 'Vegetable Oil'],
        activeEquipment: ['Small pan for tempering garlic']
      },
      {
        id: 6,
        title: 'The Final Splash & Serve',
        instruction: 'Carefully pour the hot, sizzling garlic oil directly into the simmering Kudra pot. It will hiss and release an amazing aroma. Stir once, season with salt and pepper, and serve hot next to Kisra or Asida.',
        videoSlideText: 'Step 6: Pour the sizzling garlic over the stew! Garnish, stir, and get ready to serve with warm Kisra crepes.',
        durationSeconds: 15,
        visualAnimationType: 'serve',
        soundType: 'bell',
        activeIngredients: ['Salt & Black Pepper'],
        activeEquipment: ['Heavy cooking pot']
      }
    ]
  },
  {
    id: 'kisra',
    name: 'Kisra',
    traditionalName: 'كسرة / Fermented Sorghum Bread',
    description: 'The national staple of South Sudan. A paper-thin, soft, fermented crêpe made from sorghum flour. Its distinctive sour, tangy flavor and sponge-like texture make it the perfect scoop for stews like Kudra.',
    category: 'bread',
    prepTime: 20, // fermentation is 12-24 hours but hands-on is 20m
    cookTime: 15,
    difficulty: 'Hard',
    servings: 6,
    imageUrl: 'https://picsum.photos/seed/kisra/800/600',
    equipment: ['Salla (Flat griddle or non-stick tawa pan)', 'Gargar (Spatula or thin smooth card for spreading)', 'Large mixing bowl'],
    ingredients: [
      { name: 'Sorghum Flour (Red or White)', quantity: '2.5', unit: 'cups', traditionalName: 'Dugun', substitute: 'Brown rice flour or fine millet flour', category: 'grains' },
      { name: 'All-Purpose Flour', quantity: '0.5', unit: 'cups', category: 'grains' },
      { name: 'Active Sourdough Starter', quantity: '0.25', unit: 'cup', substitute: '1/4 cup plain yogurt + 1/2 tsp dry yeast', category: 'other' },
      { name: 'Warm Water', quantity: '3', unit: 'cups', category: 'other' },
      { name: 'Vegetable Oil', quantity: '1', unit: 'tsp', description: 'For lightly wiping the pan', category: 'nuts-oils' }
    ],
    steps: [
      {
        id: 1,
        title: 'Mix the Starter Batter (Ajin)',
        instruction: 'In a large bowl, whisk 2 cups of sorghum flour with 1.5 cups of warm water and the active sourdough starter (or yogurt/yeast mixture). The batter should have the consistency of thick pancake batter.',
        videoSlideText: 'Step 1: Whisk 2 cups of sorghum flour with warm water and a sourdough starter or yogurt to begin the process.',
        durationSeconds: 15,
        visualAnimationType: 'pour',
        soundType: 'pour',
        activeIngredients: ['Sorghum Flour (Red or White)', 'Active Sourdough Starter', 'Warm Water'],
        activeEquipment: ['Large mixing bowl']
      },
      {
        id: 2,
        title: 'Ferment Overnight (Khumra)',
        instruction: 'Cover the bowl with a clean cloth and leave it in a warm place for 12 to 24 hours. The batter will rise, bubble up, and acquire a delicious tangy, sour aroma characteristic of traditional Kisra.',
        videoSlideText: 'Step 2: Let the batter ferment in a warm place for 12-24 hours until bubbles form and it smells beautifully tangy.',
        durationSeconds: 20,
        visualAnimationType: 'ferment',
        soundType: 'bell',
        activeIngredients: [],
        activeEquipment: ['Large mixing bowl']
      },
      {
        id: 3,
        title: 'Thin the Batter (Al-Tathneeya)',
        instruction: 'Add the remaining 0.5 cups of sorghum flour, 0.5 cups of all-purpose flour (which adds gluten for elasticity so the crepe does not tear), and another 1 to 1.5 cups of water. Whisk thoroughly until it is completely smooth and thin, like heavy cream.',
        videoSlideText: 'Step 3: Stir in 1/2 cup of wheat flour and more water until it becomes thin, silky, and pourable.',
        durationSeconds: 15,
        visualAnimationType: 'stir',
        soundType: 'pour',
        activeIngredients: ['All-Purpose Flour', 'Sorghum Flour (Red or White)', 'Warm Water'],
        activeEquipment: ['Large mixing bowl']
      },
      {
        id: 4,
        title: 'Heat the Salla (Griddle)',
        instruction: 'Heat your flat griddle or non-stick tawa pan over medium-high heat. Lightly wipe the surface with a paper towel dipped in oil. The pan should be hot but not smoking.',
        videoSlideText: 'Step 4: Heat a flat non-stick griddle over medium-high heat. Lightly grease it with a dab of vegetable oil.',
        durationSeconds: 10,
        visualAnimationType: 'sizzle',
        soundType: 'sizzle',
        activeIngredients: ['Vegetable Oil'],
        activeEquipment: ['Salla (Flat griddle or non-stick tawa pan)']
      },
      {
        id: 5,
        title: 'Spread the Crepe (Aba\'a)',
        instruction: 'Pour a half-cup of batter on the center of the pan. Immediately take your "gargar" (a thin, smooth plastic card or scraper) and, using smooth sweeping circular arcs, spread the batter outward from the center into a paper-thin rectangle or circle.',
        videoSlideText: 'Step 5: Pour the batter and sweep it outward with a card in a fast, fluid circular motion to make it paper-thin!',
        durationSeconds: 20,
        visualAnimationType: 'pour',
        soundType: 'sizzle',
        activeIngredients: [],
        activeEquipment: ['Salla (Flat griddle or non-stick tawa pan)', 'Gargar (Spatula or thin smooth card for spreading)']
      },
      {
        id: 6,
        title: 'Cook and Peel',
        instruction: 'Cook for only 30-45 seconds. Do not flip! The edges will curl up and the top will dry. Gently lift the crepe with your fingers starting from one side, peel it off the griddle, and place it on a cloth. It remains soft, spongy, and ready for folding!',
        videoSlideText: 'Step 6: Watch the edges peel up after 40 seconds. Lift the delicate crepe off the pan and layer it on a plate.',
        durationSeconds: 15,
        visualAnimationType: 'serve',
        soundType: 'bell',
        activeIngredients: [],
        activeEquipment: ['Salla (Flat griddle or non-stick tawa pan)']
      }
    ]
  },
  {
    id: 'asida-bamia',
    name: 'Asida with Bamia Mafraka',
    traditionalName: 'عصيدة بامية مفركة / Sorghum Dumpling & Okra Stew',
    description: 'A classic, comforting meal. Asida is a smooth, elastic, dome-shaped porridge made by kneading flour in boiling water. It is served warm, placed in the center of a large platter, with rich Bamia Mafraka (minced lamb and okra stew with peanut butter) poured all around it.',
    category: 'porridge',
    prepTime: 15,
    cookTime: 35,
    difficulty: 'Medium',
    servings: 4,
    imageUrl: 'https://picsum.photos/seed/asida/800/600',
    equipment: ['Mokhraka (Wooden kneading stick) or sturdy wooden spoon', 'Moulding bowl', 'Large stew pot'],
    ingredients: [
      { name: 'Sorghum Flour (or White Cornmeal)', quantity: '2', unit: 'cups', traditionalName: 'Dugun', substitute: 'White cornmeal / grits / cream of wheat', category: 'grains' },
      { name: 'Fresh Okra (Minced)', quantity: '300', unit: 'g', traditionalName: 'Bamia', substitute: 'Dried okra powder (1.5 tbsp)', category: 'greens' },
      { name: 'Lamb or Beef (Diced)', quantity: '400', unit: 'g', traditionalName: 'Lahma', category: 'meats' },
      { name: 'Onion (Finely Chopped)', quantity: '2', unit: 'medium', traditionalName: 'Basal', category: 'other' },
      { name: 'Garlic (Minced)', quantity: '4', unit: 'cloves', category: 'spices' },
      { name: 'Natural Peanut Paste', quantity: '3', unit: 'tbsp', category: 'nuts-oils' },
      { name: 'Dry Coriander Powder', quantity: '1', unit: 'tsp', category: 'spices' },
      { name: 'Salt & Pepper', quantity: 'To taste', unit: '', category: 'spices' },
      { name: 'Water', quantity: '4', unit: 'cups', category: 'other' }
    ],
    steps: [
      {
        id: 1,
        title: 'Sauté Meat & Aromatics',
        instruction: 'In a large pot, brown the diced lamb or beef in oil. Add the chopped onions and minced garlic, sautéing until soft, golden, and highly fragrant.',
        videoSlideText: 'Step 1: Sauté diced beef or lamb with onions and garlic until nicely browned and aromatic.',
        durationSeconds: 15,
        visualAnimationType: 'sizzle',
        soundType: 'sizzle',
        activeIngredients: ['Lamb or Beef (Diced)', 'Onion (Finely Chopped)', 'Garlic (Minced)'],
        activeEquipment: ['Large stew pot']
      },
      {
        id: 2,
        title: 'Simmer the Meat',
        instruction: 'Pour in 2 cups of water, add salt and pepper, and bring to a simmer. Cover and let the meat cook for 20 minutes until tender and delicious.',
        videoSlideText: 'Step 2: Add water, season with salt and pepper, and simmer until the meat becomes tender.',
        durationSeconds: 15,
        visualAnimationType: 'boil',
        soundType: 'boil',
        activeIngredients: ['Water', 'Salt & Pepper'],
        activeEquipment: ['Large stew pot']
      },
      {
        id: 3,
        title: 'Add and Whisk the Okra',
        instruction: 'Stir in the finely minced fresh okra. Using a wooden whisk or mafraka, whisk the okra into the boiling stock until it breaks down, releasing its natural thick, mucilaginous properties to emulsify the stew.',
        videoSlideText: 'Step 3: Stir in minced okra. Whisk vigorously to break down the okra and create a velvety texture.',
        durationSeconds: 20,
        visualAnimationType: 'stir',
        soundType: 'chop',
        activeIngredients: ['Fresh Okra (Minced)'],
        activeEquipment: ['Large stew pot']
      },
      {
        id: 4,
        title: 'Stir in Peanut Paste',
        instruction: 'Slowly whisk in 3 tbsp of peanut paste and 1 tsp of coriander. Let the stew simmer on low heat for another 5 minutes, blending all the deep flavors together.',
        videoSlideText: 'Step 4: Incorporate the peanut paste and coriander, allowing the stew to thicken on low heat.',
        durationSeconds: 15,
        visualAnimationType: 'pour',
        soundType: 'pour',
        activeIngredients: ['Natural Peanut Paste', 'Dry Coriander Powder'],
        activeEquipment: ['Large stew pot']
      },
      {
        id: 5,
        title: 'Knead the Asida',
        instruction: 'In a separate pot, bring 2.5 cups of water to a boil. Slowly add the sorghum flour while stirring constantly. Knead vigorously with your mokhraka (wooden stick) to avoid lumps. Continue kneading for 5-8 minutes until a thick, elastic dough forms.',
        videoSlideText: 'Step 5: Boil water, slowly stream in sorghum flour, and knead with a heavy wooden stick until dense and elastic.',
        durationSeconds: 25,
        visualAnimationType: 'stir',
        soundType: 'bell',
        activeIngredients: ['Sorghum Flour (or White Cornmeal)', 'Water'],
        activeEquipment: ['Mokhraka (Wooden kneading stick) or sturdy wooden spoon']
      },
      {
        id: 6,
        title: 'Mould and Serve the Feast',
        instruction: 'Grease a medium bowl with a drop of oil. Scoop the hot Asida dough into the bowl, press it down, and invert it onto a large serving platter to form a smooth, glistening dome. Ladle the hot Bamia Mafraka stew all around the base. Eat warm with your fingers!',
        videoSlideText: 'Step 6: Mould the hot dough into a beautiful glistening dome, and pour the rich okra-lamb stew all around it!',
        durationSeconds: 15,
        visualAnimationType: 'serve',
        soundType: 'bell',
        activeIngredients: [],
        activeEquipment: ['Moulding bowl']
      }
    ]
  },
  {
    id: 'ss-combo',
    name: 'South Sudanese Combo',
    traditionalName: 'كومبو / Traditional Green Greens & Peanut Stew',
    description: 'An incredibly popular and nutritious everyday stew. Fresh local leafy greens (usually pumpkin leaves, collards, or spinach) are simmered with tomatoes, onions, smoked or dried catfish, and bound together by rich peanut paste. It has a deeply earthy, savory, smoky taste.',
    category: 'stew',
    prepTime: 20,
    cookTime: 30,
    difficulty: 'Easy',
    servings: 4,
    imageUrl: 'https://picsum.photos/seed/combo/800/600',
    equipment: ['Large Dutch oven or deep pot', 'Wooden stirring spoon'],
    ingredients: [
      { name: 'Fresh Pumpkin Leaves (or Spinach)', quantity: '600', unit: 'g', traditionalName: 'Waraq El-Kara\'a', substitute: 'Kale, collard greens, or swiss chard', category: 'greens' },
      { name: 'Natural Peanut Paste', quantity: '5', unit: 'tbsp', category: 'nuts-oils' },
      { name: 'Smoked Catfish (Dried & Shredded)', quantity: '150', unit: 'g', traditionalName: 'Gurut', substitute: 'Smoked mackerel or canned sardines', category: 'meats' },
      { name: 'Tomatoes (Diced)', quantity: '2', unit: 'large', category: 'other' },
      { name: 'Onion (Chopped)', quantity: '1', unit: 'large', category: 'other' },
      { name: 'Green Bird\'s Eye Chili', quantity: '1', unit: 'whole', traditionalName: 'Shatta', category: 'spices' },
      { name: 'Water or Fish Stock', quantity: '2', unit: 'cups', category: 'other' },
      { name: 'Salt', quantity: '1', unit: 'tsp', category: 'spices' }
    ],
    steps: [
      {
        id: 1,
        title: 'Prepare the Greens & Catfish',
        instruction: 'De-stem the pumpkin leaves, washing them thoroughly to remove any sand. Shred them into bite-sized strips. Soaking dried smoked catfish in warm water for 10 minutes to soften, then rinse and shred it, removing bones.',
        videoSlideText: 'Step 1: Prep 600g of greens. Soften, rinse, and de-bone 150g of smoked catfish in warm water.',
        durationSeconds: 20,
        visualAnimationType: 'chop',
        soundType: 'chop',
        activeIngredients: ['Fresh Pumpkin Leaves (or Spinach)', 'Smoked Catfish (Dried & Shredded)'],
        activeEquipment: ['Large Dutch oven or deep pot']
      },
      {
        id: 2,
        title: 'Simmer Aromatics & Tomatoes',
        instruction: 'In your pot, combine the chopped onions, diced tomatoes, salt, and 1 cup of water. Simmer on medium heat for 5 minutes until the tomatoes soften and create a rich sauce base.',
        videoSlideText: 'Step 2: Simmer onions, tomatoes, and salt in water until soft, creating a fragrant base.',
        durationSeconds: 15,
        visualAnimationType: 'boil',
        soundType: 'boil',
        activeIngredients: ['Tomatoes (Diced)', 'Onion (Chopped)', 'Water or Fish Stock', 'Salt'],
        activeEquipment: ['Large Dutch oven or deep pot']
      },
      {
        id: 3,
        title: 'Add the Shredded Greens',
        instruction: 'Add the shredded greens to the pot in handfuls. Stir them down as they wilt. Toss in the whole green chili for a slow-releasing heat and aroma.',
        videoSlideText: 'Step 3: Add shredded pumpkin greens and a whole bird’s eye chili. Let them wilt gently.',
        durationSeconds: 15,
        visualAnimationType: 'pour',
        soundType: 'sizzle',
        activeIngredients: ['Fresh Pumpkin Leaves (or Spinach)', 'Green Bird\'s Eye Chili'],
        activeEquipment: ['Large Dutch oven or deep pot']
      },
      {
        id: 4,
        title: 'Simmer the Smoked Fish',
        instruction: 'Gently fold in the shredded smoked catfish. Pour in another cup of water, cover, and let the mixture boil together for 10 minutes to allow the smoky fish oils to infuse the greens.',
        videoSlideText: 'Step 4: Fold in the shredded smoked catfish and cook for 10 minutes, blending the rich smoky oils.',
        durationSeconds: 20,
        visualAnimationType: 'boil',
        soundType: 'boil',
        activeIngredients: ['Smoked Catfish (Dried & Shredded)'],
        activeEquipment: ['Large Dutch oven or deep pot']
      },
      {
        id: 5,
        title: 'Blend in the Peanut Butter',
        instruction: 'Mix the 5 tbsp of peanut paste with a few spoonfuls of warm liquid from the pot until creamy. Stir it thoroughly into the pot. The sauce will turn beautifully creamy, golden-brown, and incredibly savory.',
        videoSlideText: 'Step 5: Incorporate peanut paste, stirring thoroughly. Watch the sauce turn thick and creamy!',
        durationSeconds: 20,
        visualAnimationType: 'pour',
        soundType: 'pour',
        activeIngredients: ['Natural Peanut Paste'],
        activeEquipment: ['Large Dutch oven or deep pot']
      },
      {
        id: 6,
        title: 'Rest and Serve',
        instruction: 'Simmer uncovered on low for 5 more minutes until thickened. Serve this comforting stew alongside Kisra, Asida, or warm white rice.',
        videoSlideText: 'Step 6: Simmer for 5 more minutes. Rest and serve with Kisra for the ultimate home-cooked meal.',
        durationSeconds: 15,
        visualAnimationType: 'serve',
        soundType: 'bell',
        activeIngredients: [],
        activeEquipment: ['Large Dutch oven or deep pot']
      }
    ]
  },
  {
    id: 'karkadeh',
    name: 'Karkadeh',
    traditionalName: 'كركديه / Iced Spiced Hibiscus Tea',
    description: 'A deeply refreshing, bright red sweet herbal infusion made from dried calyces of the hibiscus flower, boiled with fresh ginger and whole cloves. It is a highly popular celebratory drink served ice-cold to guests in South Sudan.',
    category: 'beverage',
    prepTime: 5,
    cookTime: 15,
    difficulty: 'Easy',
    servings: 6,
    imageUrl: 'https://picsum.photos/seed/karkadeh/800/600',
    equipment: ['Medium saucepan', 'Fine mesh strainer', 'Pitcher'],
    ingredients: [
      { name: 'Dried Hibiscus Flowers', quantity: '1.5', unit: 'cups', traditionalName: 'Karkadeh calyces', category: 'beverages' },
      { name: 'Fresh Ginger (Sliced)', quantity: '2', unit: 'inch piece', traditionalName: 'Ganzabeel', category: 'spices' },
      { name: 'Whole Cloves', quantity: '6', unit: 'pieces', traditionalName: 'Qurunful', category: 'spices' },
      { name: 'Sugar (Adjust to taste)', quantity: '0.75', unit: 'cup', traditionalName: 'Sukkar', substitute: 'Honey or agave syrup', category: 'other' },
      { name: 'Water', quantity: '6', unit: 'cups', category: 'other' },
      { name: 'Fresh Mint Leaves', quantity: 'A handful', unit: 'Garnish', traditionalName: 'Na\'na', category: 'other' }
    ],
    steps: [
      {
        id: 1,
        title: 'Rinse the Flowers',
        instruction: 'Briefly rinse the dried hibiscus flowers in cold water to remove any field dust. Squeeze them dry and place them in a medium saucepan.',
        videoSlideText: 'Step 1: Rinse 1.5 cups of dried hibiscus calyces under cold water. Put them into a saucepan.',
        durationSeconds: 10,
        visualAnimationType: 'chop',
        soundType: 'pour',
        activeIngredients: ['Dried Hibiscus Flowers'],
        activeEquipment: ['Medium saucepan']
      },
      {
        id: 2,
        title: 'Add Water and Spices',
        instruction: 'Add 6 cups of water, sliced fresh ginger, and whole cloves to the pot. The ginger and cloves add a gorgeous, warm, spicy kick that cuts through the floral tartness.',
        videoSlideText: 'Step 2: Add 6 cups of water, sliced fresh ginger, and cloves to bring a warm spicy kick.',
        durationSeconds: 15,
        visualAnimationType: 'pour',
        soundType: 'pour',
        activeIngredients: ['Water', 'Fresh Ginger (Sliced)', 'Whole Cloves'],
        activeEquipment: ['Medium saucepan']
      },
      {
        id: 3,
        title: 'Boil & Infuse',
        instruction: 'Bring the mixture to a rolling boil over high heat, then reduce to medium and simmer uncovered for 10-12 minutes. The liquid will turn a stunning, deep dark crimson.',
        videoSlideText: 'Step 3: Boil and simmer for 10-12 minutes until the liquid turns a beautiful, rich crimson.',
        durationSeconds: 20,
        visualAnimationType: 'boil',
        soundType: 'boil',
        activeIngredients: [],
        activeEquipment: ['Medium saucepan']
      },
      {
        id: 4,
        title: 'Sweeten the Nectar',
        instruction: 'Remove the saucepan from the heat. Stir in 3/4 cup of sugar while the liquid is hot, stirring vigorously until fully dissolved. Feel free to adjust the sweetness according to your personal preference.',
        videoSlideText: 'Step 4: Remove from heat. Dissolve 3/4 cup of sugar while the hibiscus infusion is steaming hot.',
        durationSeconds: 15,
        visualAnimationType: 'stir',
        soundType: 'bell',
        activeIngredients: ['Sugar (Adjust to taste)'],
        activeEquipment: ['Medium saucepan']
      },
      {
        id: 5,
        title: 'Strain & Cool',
        instruction: 'Pour the hot infusion through a fine-mesh strainer into a heatproof pitcher to remove the hibiscus calyces, ginger, and cloves. Let the tea cool to room temperature, then chill in the refrigerator for at least 2 hours.',
        videoSlideText: 'Step 5: Strain the tea into a pitcher, discard the spices, and let it chill in the fridge.',
        durationSeconds: 15,
        visualAnimationType: 'pour',
        soundType: 'pour',
        activeIngredients: [],
        activeEquipment: ['Fine mesh strainer', 'Pitcher']
      },
      {
        id: 6,
        title: 'Pour Over Ice & Serve',
        instruction: 'Fill glasses with ice cubes, pour in the chilled sweet Karkadeh, and garnish with fresh mint leaves. Take a sip of this delicious, refreshing piece of South Sudanese hospitality!',
        videoSlideText: 'Step 6: Pour over ice, garnish with fresh mint, and enjoy your ice-cold, refreshing Karkadeh!',
        durationSeconds: 15,
        visualAnimationType: 'serve',
        soundType: 'bell',
        activeIngredients: ['Fresh Mint Leaves'],
        activeEquipment: ['Pitcher']
      }
    ]
  }
];

export const TRADITIONAL_INGREDIENTS_INFO = [
  {
    name: 'Maku / Komal (Peanut Paste)',
    description: 'Freshly ground, unsweetened 100% pure peanut butter. It is the cornerstone of South Sudanese culinary flavor, acting as a thickener, fat source, and savoriness booster in green stews, okra sauces, fish stews, and vegetable dishes.',
    tips: 'If buying store-bought, make sure the ONLY ingredient is peanuts. No sugar, no palm oil, and no added salt.'
  },
  {
    name: 'Kudra (Jute Leaves / Molokhia)',
    description: 'Leafy green plant known for its high mucilage content, which gives stews a smooth, slippery texture. This slipperiness is prized because it allows Kisra or Asida to slide down easily and coat the throat beautifully.',
    tips: 'If fresh is unavailable, you can purchase frozen minced Molokhia at any Middle Eastern, East African, or Asian grocer.'
  },
  {
    name: 'Dugun (Sorghum Flour)',
    description: 'Ancient grain flour that is naturally gluten-free. It has a hearty, slightly nutty, and earthy taste. When fermented with water, it naturally produces lactic acid which gives Kisra its signature sour tang.',
    tips: 'Look for "sorghum flour" or "jowar flour" at health food stores or Indian grocers. Red sorghum gives a beautiful red tint, while white sorghum is more common.'
  },
  {
    name: 'Kombo / Magadi (Traditional Lye)',
    description: 'A traditional alkaline filtrate made by steeping clean hardwood ash in water or using dried water-hyacinth ash. It is used in cooking traditional greens to instantly soften the cellulose fibers, tenderize tough leaves, and preserve chlorophyll.',
    tips: 'In modern home cooking, baking soda (sodium bicarbonate) is the perfect clean, easy substitute, achieving the exact same alkaline cooking chemistry!'
  },
  {
    name: 'Gargar (Crepe Sweeper)',
    description: 'Traditionally a piece of dried palm leaf or dried gourd. In modern South Sudanese kitchens, cooks use a thin piece of flexible plastic, like an unused credit card or plastic sheet, to sweep the fermented batter into paper-thin layers.',
    tips: 'A thin silicone dough scraper, baking spatula, or even a playing card wrapped in plastic wrap works brilliantly.'
  },
  {
    name: 'Mafraka (Wooden Whisk)',
    description: 'A hand-carved wooden stick with a cross-like structure at the bottom. It is placed in stews and spun rapidly between the palms of the hands to finely mince, whip, and emulsify stews like Kudra and Bamia without needing electricity.',
    tips: 'A modern hand blender (immersion blender) pulsed on low speed achieves a similar emulsification, or a standard wire whisk can be spun.'
  }
];
