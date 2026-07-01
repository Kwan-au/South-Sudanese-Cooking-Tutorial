export type Language = 'en' | 'juba' | 'dinka' | 'nuer' | 'bari' | 'zande' | 'shilluk';

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  description: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', description: 'Standard instruction' },
  { code: 'juba', name: 'Juba Arabic', nativeName: 'عربي جوبا', flag: '🇸🇸', description: 'Lingua franca of South Sudan' },
  { code: 'dinka', name: 'Dinka', nativeName: 'Thuɔŋjäŋ', flag: '🇸🇸', description: 'Nilotic language of the Dinka people' },
  { code: 'nuer', name: 'Nuer', nativeName: 'Thok Naath', flag: '🇸🇸', description: 'Nilotic language of the Nuer people' },
  { code: 'shilluk', name: 'Shilluk', nativeName: 'Dhøg Cøllø', flag: '🇸🇸', description: 'Nilotic language of the Shilluk people' },
  { code: 'bari', name: 'Bari', nativeName: 'Kutuk na Bari', flag: '🇸🇸', description: 'Spoken in Central Equatoria' },
  { code: 'zande', name: 'Zande', nativeName: 'Pazande', flag: '🇸🇸', description: 'Spoken in Western Equatoria' }
];

// High quality translations for Kudra Mafraka steps
const kudraTranslations: Record<number, Record<Language, string>> = {
  1: {
    en: 'Step 1: Wash and pluck 500g of fresh jute leaves. Finely shred them on a clean board.',
    juba: 'Hatwa 1: Agsil kudra ashan nadif, legidu kudra we gata uo digig bil siken.',
    dinka: 'Katueŋ: Lök kudra apuɔth, tɛm yɔɔr ku tɛm apɛi në thalaba bï thal.',
    nuer: 'Kɛw kɛl: Lwany kudra kuen, tɛm yoor ku tɛm gɔaa thin dhoal.',
    shilluk: 'Cip 1: Lwøny kudra nadif, täm ki siken dïgïg gøaa.',
    bari: 'Gilo 1: Jukan Kudra nadif, tewun kudi we gbeun na merye gwa.',
    zande: 'Gu kpara 1: Giri kudra nyanyaki, gbe aringo gbe rurungba gba.'
  },
  2: {
    en: 'Step 2: Pour 3 cups of beef stock into the pot, bring to a boil, and add the shredded greens and a pinch of baking soda.',
    juba: 'Hatwa 2: Kof sora talata kabaya shorba bil hal, we bakh kudra gata na ma surba shwaya carbonat.',
    dinka: 'Kadiäk: Kuee shorba kabaya diäk në thalaba, rɛc kudra ku kuon shwaya carbonat lual.',
    nuer: 'Kɛw rɛw: Pieth shorba diɔk ni dhoal, thal ku rɛny kudra ku carbonat ni kɔr.',
    shilluk: 'Cip 2: Buøk pieth shorba gøaa ku thal, ku rɛc kudra ye carbonat duba.',
    bari: 'Gilo 2: Seun shorba kupin muryek duba, uŋgu kudra ma carbonat kɔr go poa.',
    zande: 'Gu kpara 2: Zogo ime be anya ku rogo rago thal, kpara kudra na shwaya carbonat kpakpa.'
  },
  3: {
    en: 'Step 3: Whisk the greens vigorously using a wooden mafraka or hand blender until smooth and gelatinous.',
    juba: 'Hatwa 3: Fregu kudra ashan gwi bil mafraka mabsut laya bage layin we tana.',
    dinka: 'Kadiäk: Freg kudra apɛi ke mafraka ko thun yen bï duɔt deen yet kuɔt.',
    nuer: 'Kɛw diɔk: Freg kudra gɔaa ke mafraka jɛ thil ba dɔɔr thɔɔr.',
    shilluk: 'Cip 3: Fregu kudra gøaa ki mafraka duba bï layin mabsut.',
    bari: 'Gilo 3: Fregu Kudra duba ma mafraka laya a dule-dule nadif.',
    zande: 'Gu kpara 3: Ta kudra ni mafraka gbe kindi si nigu nzaranzara rurungba.'
  },
  4: {
    en: 'Step 4: Dilute 4 tbsp of peanut paste with a ladle of warm broth, then stir it back into the pot.',
    juba: 'Hatwa 4: Agan maku arba malaga ma shorba har, baden kof uo jua hal we ligu nadif.',
    dinka: 'Kakauan: Liel tik maku në shorba tuc, ku rɛny në thalaba lual.',
    nuer: 'Kɛw ŋuan: Luak maku kuen ni shorba, ku kuon dhoal thal gɔaa.',
    shilluk: 'Cip 4: Liel maku në shorba tuc, ku rɛny në thalaba lual gøaa.',
    bari: 'Gilo 4: Jukun maku duba ma shorba gboro, uŋgu go hal u dulin nadif.',
    zande: 'Gu kpara 4: Sa maku na kporo ime thal, kpara ku rogo rago thal ki sa rurungba.'
  },
  5: {
    en: 'Step 5: Fry 6 cloves of minced garlic and 1 tbsp of dry coriander in oil until golden brown.',
    juba: 'Hatwa 5: Gali tom sita habat ma kusbara bil zeyt laya bage asfar gwi.',
    dinka: 'Kadiëc: Caal tom det sïtem ke kusbara në zeyt ku bï lual apɛi.',
    nuer: 'Kɛw dhieec: Thal tom we kusbara ni zeyt lɔp lɔp ba lual gɔaa.',
    shilluk: 'Cip 5: Säl tom we kusbara gøaa në zeyt bï lual mabsut.',
    bari: 'Gilo 5: Gala tom tude duba ma kusbara ni zeyt laya a loŋori go.',
    zande: 'Gu kpara 5: Awada tom na kusbara rogo maku kindi si nigu lualua.'
  },
  6: {
    en: 'Step 6: Pour the sizzling garlic over the stew! Garnish, stir, and get ready to serve with warm Kisra crepes.',
    juba: 'Hatwa 6: Kof tom na korianzer sim-sim jua kudra! Arakul kudra mabsut ma kisra sakna.',
    dinka: 'Kadet: Kuee tom lual në kudra nhial! Thal lual ku rany ke kisra tuc.',
    nuer: 'Kɛw baakel: Pieth tom ni kudra nhial! Cam gɔaa ke kisra lual.',
    shilluk: 'Cip 6: Pieth tom gøaa në kudra nhial ku rany ke kisra tuc!',
    bari: 'Gilo 6: Uŋgu tom lopo go hal Kudra! Koen ma kisra gboro adubun.',
    zande: 'Gu kpara 6: Kpara tom ku rogo kudra! Ringbisi fula na kisra fufuruka.'
  }
};

// High quality translations for Kisra steps
const kisraTranslations: Record<number, Record<Language, string>> = {
  1: {
    en: 'Step 1: Whisk 2.5 cups of sorghum flour with warm water and starter to begin fermentation.',
    juba: 'Hatwa 1: Agan dugun etnin kabaya ma moya ashan bage khumra na kisra.',
    dinka: 'Katueŋ: Liit dugun në pïu tuc ke starter bï jɔɔg ye ferment.',
    nuer: 'Kɛw kɛl: Luak dugun ni pi tuc ke starter ba jɔɔg ferment gɔaa.',
    shilluk: 'Cip 1: Liit dugun dhøg Cøllø në pïu tuc ke starter bï ferment.',
    bari: 'Gilo 1: Jukun dugun ma pion gboro ashan a khumra na kisra.',
    zande: 'Gu kpara 1: Sa gbe kporo dugun na ime gboro ashan si nigba khumra.'
  },
  2: {
    en: 'Step 2: Let the batter ferment in a warm place for 12-24 hours until bubbles form.',
    juba: 'Hatwa 2: Khali ajin ashan bakhmer jua rago har le etna-ashar sa\'a laya bage hamid.',
    dinka: 'Kadiäk: Yak ajin bï yak rago tuc në thaa 12-24 bï luet jɔɔg.',
    nuer: 'Kɛw rɛw: Liy ajin ba rago tuc ni thaa 12-24 ba luet kuen.',
    shilluk: 'Cip 2: Mbu ajin bï ferment në thaa 12-24 rago tuc.',
    bari: 'Gilo 2: Hala ajin go khumra ni rago gboro sa\'a 12-24 laya kudurun.',
    zande: 'Gu kpara 2: Mbu ajin rogo rago gboro sa\'a 12-24 kindi si nigu khumra.'
  },
  3: {
    en: 'Step 3: Stir in 1/2 cup of wheat flour and more water until it becomes thin, silky, and pourable.',
    juba: 'Hatwa 3: Zid dugun feno nus kabaya ma moya laya bage khafif bil malaga.',
    dinka: 'Kadiäk: Rɛc wheat flour ku pïu det bï thin apɛi ku thit.',
    nuer: 'Kɛw diɔk: Rɛny wheat flour ku pi det ba thin lɔp lɔp.',
    shilluk: 'Cip 3: Rɛc dugun feno we pïu det bï thin ku thit gøaa.',
    bari: 'Gilo 3: Zidu dugun feno kɔr ma pion laya a khafif lala lala.',
    zande: 'Gu kpara 3: Kpara dugun feno na ime kindi si nigu khafif gbe.'
  },
  4: {
    en: 'Step 4: Heat a flat non-stick griddle over medium-high heat. Lightly grease it with vegetable oil.',
    juba: 'Hatwa 4: Sakhin salla ashan har, emsa uo bil zeyt shwaya bil warag.',
    dinka: 'Kakauan: Tuc salla në dhor, ku lök shwaya zeyt në thal nhial.',
    nuer: 'Kɛw ŋuan: Tuc salla ni dhor, ku lɔp zeyt ni dhoal nhial.',
    shilluk: 'Cip 4: Tuc salla we lök zeyt duba dhor salla nhial.',
    bari: 'Gilo 4: Sakna salla duba, jukun zeyt kɔr ni salla nhial.',
    zande: 'Gu kpara 4: Zagbara salla, kpara maku kɔr ku rogo salla nhial.'
  },
  5: {
    en: 'Step 5: Pour the batter and sweep it outward with a card in a fast, fluid circular motion to make it paper-thin!',
    juba: 'Hatwa 5: Kof ajin go jua salla we abshuru bil gargar ashan bage khafif bil mabsut.',
    dinka: 'Kadiëc: Kuee ajin në salla ku freg ke gargar bï lual apɛi yet thii.',
    nuer: 'Kɛw dhieec: Pieth ajin ni salla ku freg ke gargar ba lual gɔaa thii.',
    shilluk: 'Cip 5: Kuee ajin në salla ku freg ke gargar bï thin apɛi.',
    bari: 'Gilo 5: Uŋgu ajin ni salla, fregu ma gargar laya a khafif nadif.',
    zande: 'Gu kpara 5: Kpara ajin ku salla, gargar gbe kindi si nigu khafif gbe.'
  },
  6: {
    en: 'Step 6: Watch the edges peel up after 40 seconds. Lift the delicate crepe off the pan and layer it on a plate.',
    juba: 'Hatwa 6: Shufu gurab kedi tala, asil kisra bil ashabik nadif we kof uo bil sahan.',
    dinka: 'Kadet: Ting tɛm de kisra bï lual, gbe kisra në salla nhial ku rɛny në sahan.',
    nuer: 'Kɛw baakel: Ting tɛm de kisra lual, gbe kisra ni salla ku rɛny ni sahan.',
    shilluk: 'Cip 6: Gbe kisra në salla nhial ku rɛny në sahan.',
    bari: 'Gilo 6: Shufu tude na kisra uŋgu, gbeu kisra ni salla ku kof uo ni sahan.',
    zande: 'Gu kpara 6: Shufu rago kisra tala, gbeu kisra rogo salla ku kpara uo rogo sahan.'
  }
};

// High quality translations for Asida steps
const asidaTranslations: Record<number, Record<Language, string>> = {
  1: {
    en: 'Step 1: Sauté diced beef or lamb with onions and garlic until nicely browned and aromatic.',
    juba: 'Hatwa 1: Gali lahma ma basal we tom jua hal laya bage asfar we riha to tala.',
    dinka: 'Katueŋ: Caal ring ke basal ku tom në thalaba bï lual ku riɛm.',
    nuer: 'Kɛw kɛl: Thal ring ke basal ku tom ni dhoal ba lual ku riɛm.',
    shilluk: 'Cip 1: Säl ring basal we tom në thalaba bï lual ku riɛm gøaa.',
    bari: 'Gilo 1: Gala lahma ma basal ma tom ni hal laya loŋori go nadif.',
    zande: 'Gu kpara 1: Awada ringi na basal na tom rogo hal kindi si nigu lualua.'
  },
  2: {
    en: 'Step 2: Add water, season with salt and pepper, and simmer until the meat becomes tender.',
    juba: 'Hatwa 2: Zid moya, melé ma filfil aswad, khali uo bakhmer laya lahma bage layin.',
    dinka: 'Kadiäk: Rɛc pïu, lök mɔɔr ke filfil, ku thal lual bï ring deen duɔt.',
    nuer: 'Kɛw rɛw: Rɛny pi, lɔp mɔɔr ke filfil, ku thal dhoal ba ring duɔt.',
    shilluk: 'Cip 2: Rɛc pïu, lök mɔɔr ke filfil, thal bï ring deen duɔt.',
    bari: 'Gilo 2: Zidu pion, kof mɔɔr ma filfil, u hal laya lahma a kudurun.',
    zande: 'Gu kpara 2: Kpara ime, lök mɔɔr na filfil, ki thal kindi ringi nigu layin.'
  },
  3: {
    en: 'Step 3: Stir in minced okra. Whisk vigorously to break down the okra and create a velvety texture.',
    juba: 'Hatwa 3: Kof bamia gata na fregu uo bil mafraka gwi laya bage layin mabsut.',
    dinka: 'Kadiäk: Rɛc bamia tɛm ku freg ke mafraka bï lual apɛi yet thii.',
    nuer: 'Kɛw diɔk: Rɛny bamia tɛm ku freg ke mafraka ba lual gɔaa thii.',
    shilluk: 'Cip 3: Rɛc bamia we fregu duba ke mafraka bï layin duba.',
    bari: 'Gilo 3: Uŋgu bamia gwa, fregu ma mafraka laya a dule-dule nadif.',
    zande: 'Gu kpara 3: Kpara bamia ku ta bamia ni mafraka gbe kindi si nigu layin.'
  },
  4: {
    en: 'Step 4: Incorporate the peanut paste and coriander, allowing the stew to thicken on low heat.',
    juba: 'Hatwa 4: Kof maku ma kusbara, khali mulah ashan bage tegu shwaya bil nar khafif.',
    dinka: 'Kakauan: Rɛc maku ku kusbara, ku thal lual bï kudra deen tegu.',
    nuer: 'Kɛw ŋuan: Rɛny maku ku kusbara, ku thal dhoal ba mulah tegu.',
    shilluk: 'Cip 4: Rɛc maku ku kusbara, thal bï kudra deen tegu.',
    bari: 'Gilo 4: Uŋgu maku ma kusbara, u hal laya mulah a tegu go.',
    zande: 'Gu kpara 4: Kpara maku na kusbara, ki thal kindi mulah nigu tegu.'
  },
  5: {
    en: 'Step 5: Boil water, slowly stream in sorghum flour, and knead with a heavy wooden stick until dense and elastic.',
    juba: 'Hatwa 5: Gali moya, zid dugun dugun na agan uo bil mokhraka laya bage tegu gwi.',
    dinka: 'Kadiëc: Lual pïu, rɛc dugun ku liit ke mokhraka bï lual apɛi yet tegu.',
    nuer: 'Kɛw dhieec: Thal pi, rɛny dugun ku liit ke mokhraka ba lual gɔaa tegu.',
    shilluk: 'Cip 5: Lual pïu, rɛc dugun ku liit ke mokhraka bï tegu.',
    bari: 'Gilo 5: Gala pion, zidu dugun ku jukun ma mokhraka laya tegu nadif.',
    zande: 'Gu kpara 5: Gali ime, kpara dugun ku ta dugun ni mokhraka gbe kindi si nigu tegu.'
  },
  6: {
    en: 'Step 6: Mould the hot dough into a beautiful glistening dome, and pour the rich okra-lamb stew all around it!',
    juba: 'Hatwa 6: Kof asida bil sahan kabir bil shakil asida, we kof mulah bamia le jemb.',
    dinka: 'Kadet: Mould asida në sahan kabir, ku kuee mulah bamia në jemb lual.',
    nuer: 'Kɛw baakel: Mould asida ni sahan kabir, ku pieth mulah bamia ni jemb.',
    shilluk: 'Cip 6: Mould asida në sahan duba, ku kuee mulah bamia jemb lual.',
    bari: 'Gilo 6: Kof asida ni sahan duba, uŋgu mulah bamia ni jemb adubun.',
    zande: 'Gu kpara 6: Kpara asida rogo sahan duba, ku kpara mulah bamia ku kure-kure.'
  }
};

export const getStaticTranslation = (recipeId: string, stepId: number, lang: Language): string | null => {
  if (lang === 'en') return null; // Default already in step.videoSlideText
  let dict: Record<number, Record<Language, string>> | null = null;
  if (recipeId === 'kudra-mafraka') dict = kudraTranslations;
  else if (recipeId === 'kisra') dict = kisraTranslations;
  else if (recipeId === 'asida-bamia') dict = asidaTranslations;

  if (dict && dict[stepId] && dict[stepId][lang]) {
    return dict[stepId][lang];
  }
  return null;
};
