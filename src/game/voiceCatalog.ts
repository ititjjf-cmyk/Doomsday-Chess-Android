export type GeminiBaseVoice = 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr';

export type VoiceAcousticFx = 'none' | 'armor' | 'cosmic' | 'robot' | 'thunder' | 'mystic';

export interface CharacterVoiceSpec {
  speakerName: string;
  quote: string;
  geminiVoice: GeminiBaseVoice;
  style: string;
  fx: VoiceAcousticFx;
}

// Bump whenever voice directions or quotes change so cached WAV files regenerate cleanly.
export const VOICE_CATALOG_VERSION = 'v2';

export const CHARACTER_VOICES: Record<string, CharacterVoiceSpec> = {
  // ===== GREEN / DOOM'S FORCES =====
  'dr-doom': {
    speakerName: 'DoctorDoom',
    quote: 'Doom kneels to no one!',
    geminiVoice: 'Charon',
    style:
      'Distinctive Latvian Eastern-European accent inspired by the Avengers: Doomsday trailer, theatrical masked monarch speaking from behind a cold iron visor; measured rolling consonants, clipped deliberate pauses, charismatic mid-deep baritone simmering with regal menace and absolute disdain',
    fx: 'armor',
  },
  'scarlet-witch': {
    speakerName: 'ScarletWitch',
    quote: 'You took everything from me.',
    geminiVoice: 'Kore',
    style:
      'Iconic movie performance: fierce grief-stricken sorceress with a light Sokovian Eastern-European lilt, quiet trembling fury escalating with terrifying hex-magic conviction, raw and unforgettable',
    fx: 'mystic',
  },
  hulk: {
    speakerName: 'Hulk',
    quote: 'Hulk smash!',
    geminiVoice: 'Fenrir',
    style:
      'Blockbuster movie monster roar: colossal chest-rattling rage, deep distorted guttural growl tearing out with explosive seismic force and savage breath',
    fx: 'thunder',
  },
  alioth: {
    speakerName: 'Alioth',
    quote: 'All timelines end in the Void!',
    geminiVoice: 'Charon',
    style:
      'Colossal swirling storm-entity from the end of time, vast hollow roaring thunder-voice stretching across eternity with relentless terrifying hunger',
    fx: 'cosmic',
  },
  'dr-strange': {
    speakerName: 'DoctorStrange',
    quote: "Dormammu, I've come to bargain!",
    geminiVoice: 'Charon',
    style:
      'Iconic film delivery: crisp refined American baritone with subtle theatrical British polish, razor-sharp intellect, cool fearless bravado and fierce unwavering resolve under impossible odds',
    fx: 'mystic',
  },
  clea: {
    speakerName: 'Clea',
    quote: 'The Dark Dimension obeys me.',
    geminiVoice: 'Zephyr',
    style:
      'Regal cinematic warrior sorceress, sharp cool high-born alto flashing with arcane menace, poise, and fierce interdimensional authority',
    fx: 'mystic',
  },
  'captain-marvel': {
    speakerName: 'CaptainMarvel',
    quote: 'Higher, further, faster, baby!',
    geminiVoice: 'Kore',
    style:
      'Bold blockbuster pilot swagger: upbeat fierce confidence, electric adrenaline punch, fiery grin radiating unstoppable cosmic strength',
    fx: 'none',
  },
  wong: {
    speakerName: 'Wong',
    quote: 'Fortify your minds!',
    geminiVoice: 'Fenrir',
    style:
      'Commanding movie Sorcerer Supreme: grounded booming gravelly urgency, stoic martial discipline barking a thunderous defensive order',
    fx: 'none',
  },
  sylvie: {
    speakerName: 'Sylvie',
    quote: 'This universe is breaking free.',
    geminiVoice: 'Zephyr',
    style:
      'Sharp modern British rebel accent straight out of the series, fierce breathless determination, taut defiance and raw emotional grit',
    fx: 'mystic',
  },
  sentinel: {
    speakerName: 'Sentinel',
    quote: 'Mutant detected. Terminate.',
    geminiVoice: 'Charon',
    style:
      'Towering sci-fi killer automaton from the movie trailers: hollow emotionless metallic bass, slow precise mechanical cadence radiating doom',
    fx: 'robot',
  },
  'witch-emerald': {
    speakerName: 'EmeraldWitch',
    quote: 'Feel the venom of the coven!',
    geminiVoice: 'Kore',
    style:
      'Wicked cinematic dark witch, sly venomous smirk curling into a fierce snarling hex incantation',
    fx: 'mystic',
  },
  'witch-heliodor': {
    speakerName: 'HeliodorWitch',
    quote: 'By golden flame, I command you!',
    geminiVoice: 'Zephyr',
    style:
      'Radiant fanatic sun-witch, piercing ringing voice ablaze with fiery arcane command',
    fx: 'mystic',
  },
  'witch-amethyst': {
    speakerName: 'AmethystWitch',
    quote: 'Shadows claim your fate!',
    geminiVoice: 'Kore',
    style:
      'Dark haunting occult sorceress, icy velvet whisper snapping abruptly into a terrifying curse',
    fx: 'mystic',
  },

  // ===== WHITE ALLIANCE =====
  'captain-america': {
    speakerName: 'CaptainAmerica',
    quote: 'Avengers, assemble!',
    geminiVoice: 'Fenrir',
    style:
      'Iconic movie climax delivery: battle-worn earnest American soldier pausing in tense silence before erupting with fierce gravelly heroic grit and hushed roaring command',
    fx: 'none',
  },
  sentry: {
    speakerName: 'Sentry',
    quote: 'I have the power of a million exploding suns!',
    geminiVoice: 'Charon',
    style:
      'Trailer-style unstable god-being: quiet breathless tremble tearing open into a blistering deafening proclamation overflowing with blinding solar power and dread',
    fx: 'cosmic',
  },
  thor: {
    speakerName: 'Thor',
    quote: 'Bring me Thanos!',
    geminiVoice: 'Fenrir',
    style:
      'Iconic movie entrance roar: huge booming Norse-Australian warrior thunder, fierce righteous vengeance and echoing sky-splitting fury',
    fx: 'thunder',
  },
  'the-thing': {
    speakerName: 'TheThing',
    quote: "It's clobberin' time!",
    geminiVoice: 'Fenrir',
    style:
      'Classic rough-and-tumble Brooklyn-New-York powerhouse accent, gravelly booming grinning shout built like slamming granite',
    fx: 'none',
  },
  'professor-x': {
    speakerName: 'ProfessorX',
    quote: 'Just because someone stumbles does not mean they are lost.',
    geminiVoice: 'Charon',
    style:
      'Warm distinguished theatrical British elder accent: gentle resonant velvet dignity vibrating with immense telepathic poise and fierce quiet strength',
    fx: 'mystic',
  },
  magneto: {
    speakerName: 'Magneto',
    quote: 'Peace was never an option.',
    geminiVoice: 'Charon',
    style:
      'Commanding Shakespearean British master of magnetism: rich deep silky baritone steeped in icy aristocratic rage and tragic inevitability',
    fx: 'armor',
  },
  'reed-richards': {
    speakerName: 'ReedRichards',
    quote: 'I have already calculated every outcome.',
    geminiVoice: 'Puck',
    style:
      'Crisp articulate American genius cadence from the films, intense focused determination carrying quiet heavy responsibility under fire',
    fx: 'none',
  },
  'sue-storm': {
    speakerName: 'SueStorm',
    quote: 'You are not getting past my shield!',
    geminiVoice: 'Kore',
    style:
      'Fierce movie powerhouse heroine: resonant calm steel turning sharply forceful, unbreakable protective fury and clear vocal strength',
    fx: 'none',
  },
  cyclops: {
    speakerName: 'Cyclops',
    quote: 'Optic blast! To me, my X-Men!',
    geminiVoice: 'Puck',
    style:
      'Crisp heroic field commander callout: punchy disciplined American baritone surging with urgent battlefield energy',
    fx: 'none',
  },
  'sam-wilson': {
    speakerName: 'SamWilson',
    quote: 'On your left!',
    geminiVoice: 'Puck',
    style:
      'Iconic movie callback delivery: sharp energetic charismatic soldier soaring past at high speed, warm punchy grin and heroic momentum',
    fx: 'none',
  },
  'bucky-barnes': {
    speakerName: 'BuckyBarnes',
    quote: "I'm with you till the end of the line.",
    geminiVoice: 'Charon',
    style:
      'Quiet gravelly battle-scarred veteran voice, low steady fierce brotherhood heavy with emotion and grit',
    fx: 'none',
  },
  'ant-man': {
    speakerName: 'AntMan',
    quote: 'Time to get really, really small!',
    geminiVoice: 'Puck',
    style:
      'Fast likable quick-witted American everyman hero, upbeat comedic adrenaline dash bursting into heroic bravado',
    fx: 'none',
  },
  'shang-chi': {
    speakerName: 'ShangChi',
    quote: 'I am ready for the Ten Rings!',
    geminiVoice: 'Puck',
    style:
      'Sharp modern athletic martial-arts lead from the movie climax, crisp focused resolve exploding with ringing spirit',
    fx: 'none',
  },
  gambit: {
    speakerName: 'Gambit',
    quote: 'The name is Gambit. Remember it.',
    geminiVoice: 'Charon',
    style:
      'Thick charming Louisiana Cajun drawl straight from the movie cameo: silky outlaw smirk, playful rolling bayou swagger turning fiercely dangerous',
    fx: 'none',
  },
  yelena: {
    speakerName: 'Yelena',
    quote: 'Such a poser!',
    geminiVoice: 'Zephyr',
    style:
      'Iconic dry Russian-accented assassin sarcasm from the films: deadpan mocking chuckle, crisp clipped bite overflowing with lethal attitude',
    fx: 'none',
  },
  mystique: {
    speakerName: 'Mystique',
    quote: 'You never know who I really am.',
    geminiVoice: 'Kore',
    style:
      'Sleek enigmatic movie shapeshifter: low smoky velvety alto purring with cool calculated danger and shifting menace',
    fx: 'none',
  },
  'human-torch': {
    speakerName: 'HumanTorch',
    quote: 'Flame on!',
    geminiVoice: 'Puck',
    style:
      'Cocky electric young hotshot ignite-shout from the movie trailers: fearless exuberant grin blazing straight upward into a fiery roar',
    fx: 'none',
  },
  namor: {
    speakerName: 'Namor',
    quote: 'Imperius Rex! Kneel to Talokan!',
    geminiVoice: 'Fenrir',
    style:
      'Proud fierce Mesoamerican undersea monarch: deep rolling war-cry drenched in ancient royal anger and unstoppable fury',
    fx: 'thunder',
  },

  // ===== EXPANDED MARVEL ROSTER (26) =====
  thanos: {
    speakerName: 'Thanos',
    quote: 'I am inevitable.',
    geminiVoice: 'Charon',
    style:
      'Iconic blockbuster villain line: deep cavernous rumbling bass, glacially slow calm certainty, absolute cold finality with zero yelling — terrifying stillness',
    fx: 'cosmic',
  },
  ultron: {
    speakerName: 'Ultron',
    quote: 'There are no strings on me.',
    geminiVoice: 'Charon',
    style:
      'Iconic chilling trailer performance: silky theatrical velvet baritone, playful dark irony laced with sharp metallic menace and eerie calm',
    fx: 'robot',
  },
  'infinity-ultron': {
    speakerName: 'InfinityUltron',
    quote: 'I see everything. All universes bow before me!',
    geminiVoice: 'Charon',
    style:
      'Ascended multiversal AI god: calm towering metallic baritone layered with resonant cosmic harmonics and unstoppable mechanical omnipotence',
    fx: 'robot',
  },
  ironman: {
    speakerName: 'IronMan',
    quote: 'I am Iron Man.',
    geminiVoice: 'Puck',
    style:
      'Iconic movie finale delivery: wry crisp American genius cadence slowing down with quiet defiant resolve, subtle breath of steel behind the armored helmet',
    fx: 'armor',
  },
  'black-panther': {
    speakerName: 'BlackPanther',
    quote: 'Wakanda forever!',
    geminiVoice: 'Charon',
    style:
      'Iconic movie battle cry: noble resonant African-Wakandan royal accent, dignified booming warrior-king call filled with fierce pride and sacred power',
    fx: 'none',
  },
  nightcrawler: {
    speakerName: 'Nightcrawler',
    quote: 'Mein Gott! Watch this bamf!',
    geminiVoice: 'Puck',
    style:
      'Spirited playful German accent straight out of the films, nimble swashbuckling flair bursting with grinning acrobatic excitement',
    fx: 'none',
  },
  'kate-bishop': {
    speakerName: 'KateBishop',
    quote: 'Never miss a shot!',
    geminiVoice: 'Zephyr',
    style:
      'Quick bright spirited young New York archer, punchy fiery enthusiasm with fearless sharp confidence',
    fx: 'none',
  },
  'america-chavez': {
    speakerName: 'AmericaChavez',
    quote: 'Star portal open! Stand back!',
    geminiVoice: 'Zephyr',
    style:
      'Fiery fearless young Latina multiverse hero, bold punchy shout driving straight through reality',
    fx: 'none',
  },
  'red-guardian': {
    speakerName: 'RedGuardian',
    quote: 'Still fits! For the motherland!',
    geminiVoice: 'Fenrir',
    style:
      'Huge boisterous Russian bear accent from the movies: booming chest-thumping jovial roar overflowing with proud wild passion',
    fx: 'none',
  },
  ghost: {
    speakerName: 'Ghost',
    quote: 'You cannot hit what is not there.',
    geminiVoice: 'Zephyr',
    style:
      'Cold taut phantom British-tinged whisper from the films: eerie flickering menace honed by relentless pain and lethal focus',
    fx: 'mystic',
  },
  'us-agent': {
    speakerName: 'USAgent',
    quote: 'I am Captain America!',
    geminiVoice: 'Fenrir',
    style:
      'Volatile cracking furious movie shout: strained angry desperate soldier snapping in violent wounded rage',
    fx: 'none',
  },
  beast: {
    speakerName: 'Beast',
    quote: 'Oh, my stars and garters!',
    geminiVoice: 'Charon',
    style:
      'Cultured refined theatrical baritone from the films: eloquent velvet precision roused into fierce sudden strength',
    fx: 'none',
  },
  'the-ancient-one': {
    speakerName: 'TheAncientOne',
    quote: 'We never lose our demons. We only learn to live above them.',
    geminiVoice: 'Kore',
    style:
      'Serene crisp otherworldly British mystic accent: calm crystalline stillness radiating unshakable ancient wisdom and piercing power',
    fx: 'mystic',
  },
  'cassandra-nova': {
    speakerName: 'CassandraNova',
    quote: 'Your mind is an open book to me.',
    geminiVoice: 'Zephyr',
    style:
      'Unsettling razor-sharp British trailer villainess: cheerfully polite soft purr hiding spine-chilling sadistic glee',
    fx: 'mystic',
  },
  quicksilver: {
    speakerName: 'Quicksilver',
    quote: "You didn't see that coming?",
    geminiVoice: 'Puck',
    style:
      'Cocky rapid Sokovian Eastern-European accent from the movie: breezy mocking smirk darting by at lightning speed',
    fx: 'none',
  },
  'black-widow': {
    speakerName: 'BlackWidow',
    quote: "I've got red in my ledger. I'd like to wipe it out.",
    geminiVoice: 'Kore',
    style:
      'Cool poised low-alto movie spy delivery: sharp controlled calm carrying haunted fierce iron determination',
    fx: 'none',
  },
  'clint-barton': {
    speakerName: 'ClintBarton',
    quote: 'The city is flying, and I have a bow and arrow.',
    geminiVoice: 'Puck',
    style:
      'Gritty dry deadpan movie archer: wry exasperated realism snapping into steady fearless readiness',
    fx: 'none',
  },
  'spider-man': {
    speakerName: 'SpiderMan',
    quote: 'Friendly neighborhood Spider-Man coming through!',
    geminiVoice: 'Puck',
    style:
      'Youthful quick-talking Queens-New-York hero from the movies: breathless excited charm bursting with earnest adrenaline',
    fx: 'none',
  },
  'monica-rambeau': {
    speakerName: 'MonicaRambeau',
    quote: 'Try breaking through the speed of light!',
    geminiVoice: 'Kore',
    style:
      'Confident electric movie energy hero: sharp bold ringing strength soaring straight through gunfire',
    fx: 'none',
  },
  vision: {
    speakerName: 'Vision',
    quote: 'A thing is not beautiful because it lasts.',
    geminiVoice: 'Charon',
    style:
      'Deep poetic cultured British synthetic baritone from the movies: gentle mournful dignity vibrating with quiet unyielding resolve',
    fx: 'mystic',
  },
  wolverine: {
    speakerName: 'Wolverine',
    quote: "I'm the best there is at what I do.",
    geminiVoice: 'Fenrir',
    style:
      'Iconic movie berserker grit: gravelly cigar-rough Canadian baritone snarling through clenched teeth with coiled savage fury',
    fx: 'none',
  },
  deadpool: {
    speakerName: 'Deadpool',
    quote: 'Maximum effort!',
    geminiVoice: 'Puck',
    style:
      'Iconic hyper-kinetic movie mercenary: manic grinning Canadian wisecrack blasting straight into explosions with reckless joy',
    fx: 'none',
  },
  hela: {
    speakerName: 'Hela',
    quote: 'Kneel before the Goddess of Death.',
    geminiVoice: 'Kore',
    style:
      'Imperious theatrical Australian-British movie villainess: wicked amused scorn sliding effortlessly into cold devastating royal command',
    fx: 'mystic',
  },
  odin: {
    speakerName: 'Odin',
    quote: 'Hear the wrath of the Allfather!',
    geminiVoice: 'Charon',
    style:
      'Grand Shakespearean royal British sky-father roar from the films: ancient gravelly thunder echoing down the halls of Asgard',
    fx: 'thunder',
  },
  'loki-normal': {
    speakerName: 'Loki',
    quote: 'I am burdened with glorious purpose!',
    geminiVoice: 'Charon',
    style:
      'Iconic silky theatrical British trickster performance: dramatic quivering pride bursting from smug sneer into grand defiant roar',
    fx: 'none',
  },
  storm: {
    speakerName: 'Storm',
    quote: 'Hear the roar of the tempest!',
    geminiVoice: 'Kore',
    style:
      'Regal commanding weather-goddess declaration: rich soaring majestic cadence rolling like distant lightning and crashing thunder',
    fx: 'thunder',
  },
  'jean-grey': {
    speakerName: 'JeanGrey',
    quote: 'I am fire and life incarnate!',
    geminiVoice: 'Zephyr',
    style:
      'Transcendent cosmic Phoenix climax: trembling intensity erupting into a fierce blazing celestial proclamation',
    fx: 'cosmic',
  },
  knull: {
    speakerName: 'Knull',
    quote: 'I am the Void! All light will die.',
    geminiVoice: 'Charon',
    style:
      'Ancient primordial abyss god: cavernous chilling baritone echoing across dead stars before exploding with wrath',
    fx: 'cosmic',
  },
  venom: {
    speakerName: 'Venom',
    quote: 'We are Venom!',
    geminiVoice: 'Fenrir',
    style:
      'Guttural layered symbiote monster roar: snarling menace surging with dark protective fury',
    fx: 'mystic',
  },

  // ===== COSMIC ENTITIES =====
  galactus: {
    speakerName: 'Galactus',
    quote: 'I hunger! Your world is mine.',
    geminiVoice: 'Charon',
    style:
      'Colossal planet-devouring voice from the Fantastic Four trailer: impossibly vast slow subterranean Yorkshire-tinged booming bass vibrating across galaxies with ancient terrifying hunger',
    fx: 'cosmic',
  },
  'shalla-bal': {
    speakerName: 'ShallaBal',
    quote: 'I herald the end of this world.',
    geminiVoice: 'Zephyr',
    style:
      'Chilling serene silver herald voice from the trailer: ethereal glassy cadence carrying sorrowful cosmic finality and icy stillness',
    fx: 'cosmic',
  },
  'loki-god-of-stories': {
    speakerName: 'LokiGodOfStories',
    quote: 'For you. For all of us.',
    geminiVoice: 'Charon',
    style:
      'Iconic season-finale sacrifice delivery: hushed breathless emotional British baritone trembling with quiet heartbreaking nobility and cosmic resolve',
    fx: 'cosmic',
  },
  'god-emperor-doom': {
    speakerName: 'GodEmperorDoom',
    quote: 'Hell answers to me!',
    geminiVoice: 'Charon',
    style:
      'Authentic Avengers: Doomsday trailer Doctor Doom vocal delivery: distinctive stylized Latvian Eastern-European accent, resonant armored mask baritone, slow razor-sharp theatrical pauses filled with charismatic chilling menace — cold absolute command erupting into terrifying demonic sovereignty',
    fx: 'armor',
  },
  'god-doom-reality-rip': {
    speakerName: 'GodEmperorDoom',
    quote: 'That appears... untrue.',
    geminiVoice: 'Charon',
    style:
      'Cold omnipotent certainty: calm quiet disdain followed by a reality-shattering snap as he tears his rival apart',
    fx: 'armor',
  },
  'thanos-snap': {
    speakerName: 'Thanos',
    quote: 'I am inevitable.',
    geminiVoice: 'Charon',
    style:
      'Iconic blockbuster climax: deep cavernous rumbling bass, glacially calm absolute certainty ending in a sharp world-silencing finger snap',
    fx: 'cosmic',
  },
  'infinity-ultron-cosmic': {
    speakerName: 'InfinityUltron',
    quote: 'Witness the birth of a supernova!',
    geminiVoice: 'Charon',
    style:
      'Colossal cosmic AI overload: serene chilling certainty surging into a blinding galaxy-shattering proclamation',
    fx: 'robot',
  },
};

import { ANIME_QUOTES } from './animeRoster';
import { CHAOS_QUOTES } from './chaosRoster';
import { ARK_QUOTES } from './arkRoster';

export function getCharacterVoiceSpec(characterId: string): CharacterVoiceSpec | null {
  return CHARACTER_VOICES[characterId] ?? null;
}

export function getCharacterQuote(characterId: string): string {
  return (
    CHARACTER_VOICES[characterId]?.quote ??
    ANIME_QUOTES[characterId] ??
    CHAOS_QUOTES[characterId] ??
    ARK_QUOTES[characterId] ??
    ''
  );
}
