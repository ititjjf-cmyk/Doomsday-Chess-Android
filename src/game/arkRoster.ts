import { AbilityDef, CharacterDef, CosmicEntityId, PieceType, Side } from './chessTypes';
import { AbilityVfxProfile } from './abilityVfx';

export const ARK_DEFAULT_COSMIC_LOADOUT: Record<Side, CosmicEntityId[]> = {
  white: [],
  green: [],
};

export type ArkAnatomyGroup =
  | 'titan'
  | 'wyvern'
  | 'dragon'
  | 'phoenix'
  | 'theropod'
  | 'spino'
  | 'raptor'
  | 'croc'
  | 'sauropod'
  | 'ceratops'
  | 'stego'
  | 'ankylo'
  | 'flyer'
  | 'bat'
  | 'mammal-predator'
  | 'bear-sloth'
  | 'ape'
  | 'mammal-tank'
  | 'golem'
  | 'arachnid'
  | 'serpent'
  | 'ocean-leviathan'
  | 'squid'
  | 'crab-turtle'
  | 'tek'
  | 'drake';

export type ArkArchetype =
  | 'titan-meteor'       // Element meteor / quake AoE push & pierce
  | 'dragonfire'         // Sustained Dragon / Fire / Magma cone blast (shield pierce)
  | 'frost-breath'       // Blizzard / Mana / Ice Titan freeze lockdown
  | 'lightning-storm'    // High-voltage Lightning / Voidwyrm / Overseer beam pierce
  | 'venom-acid'         // Corrosive Poison / Basilisk / Arthro / Broodmother ability lock
  | 'stealth-pounce'     // Shadowmane / Rock Drake / Desmodus / Thyla ambush + freeze
  | 'apex-jaws'          // Giga / Carcha / Rex / Spino / Mosasaurus bone-crushing clamp (shield pierce + knockback)
  | 'seismic-stomp'      // Titanosaur / Bronto / Anky / Rhino / Triceratops AoE knockback
  | 'pack-roar'          // Yuty / Direwolf / Gigantoraptor / Phoenix combat-buffer hybrid
  | 'grapple-snare'      // Rhyniognatha / Tusoteuthis / Karkinos / Bloodstalker yank & bind
  | 'tek-artillery'      // Astrodelphis / Velonasaur / Tropeo / Enforcer precision range
  | 'healer-sanctuary'   // Pure support healer, cleanse, oasis revival, & sanctuary ward (Daeodon, Snow Owl, Oasisaur, Unicorn, etc.)
  | 'carrier-transport'  // Non-lethal airlift, glider rescue, tactical swap & sonar scout (Quetzal, Maewing, Procoptodon, Parasaur, etc.)
  | 'fortress-bastion'   // Living shield wall, force-field barricade, bodyguard swap & harmless shove (Carbonemys, Stego, Doedi, Diplo, etc.)
  | 'torpor-control';    // Non-lethal torpor, narcotic stun, pheromone fog & snare tether (Pachyrhino, Lymantria, Araneo, Equus, etc.)

export type ArkCombatRange = 'melee' | 'hybrid' | 'ranged';

export interface ArkMeta {
  anatomy: ArkAnatomyGroup;
  archetype: ArkArchetype;
  range: ArkCombatRange;
  vfxKind: AbilityVfxProfile['kind'];
  bannerSubtitle: string;
  quote: string;
}

interface RawArkSpec {
  id: string;
  name: string;
  shortName: string;
  side: Side;
  role: PieceType;
  faction: string;
  accent: string;
  accent2: string;
  epithet: string;
  lore: string;
  anatomy: ArkAnatomyGroup;
  archetype: ArkArchetype;
  range: ArkCombatRange;
  vfxKind: AbilityVfxProfile['kind'];
  sub: string;
  quote: string;
  reserve?: boolean;
}

function spec(
  id: string,
  name: string,
  shortName: string,
  side: Side,
  role: PieceType,
  faction: string,
  accent: string,
  accent2: string,
  epithet: string,
  lore: string,
  anatomy: ArkAnatomyGroup,
  archetype: ArkArchetype,
  range: ArkCombatRange,
  vfxKind: AbilityVfxProfile['kind'],
  sub: string,
  quote: string,
  reserve = false
): RawArkSpec {
  return {
    id,
    name,
    shortName,
    side,
    role,
    faction,
    accent,
    accent2,
    epithet,
    lore,
    anatomy,
    archetype,
    range,
    vfxKind,
    sub,
    quote,
    reserve,
  };
}

const ARK_SPECS: RawArkSpec[] = [
  // =========================================================================
  // TRANSPORTED FROM CHAOS CHESS (8 CORE ARK ICONS)
  // =========================================================================
  spec('ark-king-titan', 'King Titan', 'King Titan', 'green', 'k', 'Extinction Omega', '#a855f7', '#ef4444', 'Omega Level Threat',
    'Towering Element-corrupted colossus raining orbital Element meteors and sweeping armies aside.',
    'titan', 'titan-meteor', 'hybrid', 'void', 'Omega Element Meteor Bombardment', 'Element storms rain down — the Omega Titan wakes!'),
  spec('ark-phoenix', 'Phoenix', 'Phoenix', 'white', 'r', 'Scorched Earth', '#f97316', '#fde047', 'Flame Eternal',
    'Mythic solar firebird circling the dunes, reborn from superheated ash to shield allies in blazing light.',
    'phoenix', 'pack-roar', 'ranged', 'beam', 'Solar Rebirth Supernova', 'From scorching ash, eternal flame takes wing.'),
  spec('ark-dragon', 'The Dragon', 'ARK Dragon', 'green', 'q', 'The Island Boss', '#dc2626', '#fb923c', 'Guardian of the Flame',
    'Colossal winged Guardian unleashing piercing fireballs and sweeping dragonfire torrents across enemy lines.',
    'dragon', 'dragonfire', 'ranged', 'beam', 'Molten Dragonfire Breath', 'Face the molten fury of the Guardian Dragon.'),
  spec('ark-fire-wyvern', 'Fire Wyvern', 'Fire Wyvern', 'white', 'p', 'Wyvern Trench', '#ef4444', '#facc15', 'Inferno Drake',
    'Volcanic wyvern projecting sustained streams of scorching flame down contested lanes.',
    'wyvern', 'dragonfire', 'ranged', 'beam', 'Scorching Flame Stream', 'The desert burns beneath my wings.'),
  spec('ark-ice-wyvern', 'Ice Wyvern', 'Ice Wyvern', 'white', 'p', 'Frost Wyvern', '#38bdf8', '#e0f2fe', 'Glacial Drake',
    'Sub-zero frost wyvern sweeping chilling blizzard breath that freezes advancing rivals solid.',
    'wyvern', 'frost-breath', 'ranged', 'shield', 'Glacial Blizzard Freeze', 'Winter answers my call — freeze in place.'),
  spec('ark-lightning-wyvern', 'Lightning Wyvern', 'Volt Wyvern', 'white', 'b', 'Wyvern Trench', '#818cf8', '#f5d0fe', 'Storm Drake',
    'High-voltage desert wyvern firing concentrated purple plasma lightning bolts through enemy shields.',
    'wyvern', 'lightning-storm', 'ranged', 'lightning', 'Overcharge Plasma Lightning', 'Stormlight arcs straight through your defenses.'),
  spec('ark-poison-wyvern', 'Poison Wyvern', 'Poison Wyvern', 'green', 'p', 'Wyvern Trench', '#22c55e', '#bef264', 'Venom Drake',
    'Acid-spitting wyvern lobbing long-range corrosive poison mortar spheres that lock abilities.',
    'wyvern', 'venom-acid', 'ranged', 'portal', 'Corrosive Venom Mortar', 'Not a drop of venom misses its mark.'),
  spec('ark-mosasaurus', 'Mosasaurus', 'Mosasaurus', 'white', 'r', 'Deep Abyss', '#0284c7', '#2dd4bf', 'Leviathan of the Abyss',
    'Colossal oceanic apex reptile bursting from the trenches with crushing serrated jaws.',
    'ocean-leviathan', 'apex-jaws', 'melee', 'shockwave', 'Abyssal Leviathan Breach', 'The ocean floor opens beneath your feet.'),

  // =========================================================================
  // STARTING WHITE LINEUP LEADERS & HEROES (NON-TINY ARK ICONS)
  // =========================================================================
  spec('ark-yutyrannus', 'Yutyrannus', 'Yutyrannus', 'white', 'k', 'Snow Peaks', '#e2e8f0', '#f59e0b', 'Feathered Battle Commander',
    'Commanding feathered tyrant whose Courage Roar steels nearby allies while Fear Roars scatter enemies.',
    'theropod', 'pack-roar', 'hybrid', 'shield', 'Alpha Courage & Fear Roar', 'Hear the warlord roar — stand unbroken!'),
  spec('ark-giganotosaurus', 'Giganotosaurus', 'Giganoto', 'white', 'q', 'The Island Apex', '#65a30d', '#dc2626', 'Apex Rage Tyrant',
    'Mountainous serrated-jaw carnivore whose Rage meter explodes into shield-shattering Gnash bites.',
    'theropod', 'apex-jaws', 'melee', 'shockwave', 'Apex Gnash & Rage Strike', 'Even Tek walls crumble before Giga jaws!'),
  spec('ark-shadowmane', 'Shadowmane', 'Shadowmane', 'white', 'n', 'Genesis Part 2', '#06b6d4', '#a855f7', 'Bioluminescent Lionfish',
    'Phasing abyssal feline that cloaks into invisibility, blinks across lanes, and unleashes venomous stun-slashes.',
    'mammal-predator', 'stealth-pounce', 'hybrid', 'dash', 'Shadow Blink Multi-Slash', 'Cloaked in neon mist — already behind you.'),
  spec('ark-rock-drake', 'Rock Drake', 'Rock Drake', 'white', 'n', 'Aberration', '#7c3aed', '#2dd4bf', 'Chameleon Glider',
    'Feathered subterranean predator scaling vertical cliffs, turning invisible, and diving silently onto prey.',
    'drake', 'stealth-pounce', 'hybrid', 'dash', 'Cloak & Feather-Glide Pounce', 'From invisible walls, the drake dives true.'),
  spec('ark-snow-owl', 'Snow Owl', 'Snow Owl', 'white', 'b', 'Extinction', '#f8fafc', '#38bdf8', 'Cryo Healer Raptor',
    'Thermal-vision snowy owl diving from frozen skies to encase allies in healing ice domes or freeze threats without bloodshed.',
    'flyer', 'healer-sanctuary', 'ranged', 'shield', 'Encapsulating Cryo Heal', 'Frozen stillness mends the flock.'),
  spec('ark-rex', 'Tyrannosaurus Rex', 'T-Rex', 'white', 'p', 'The Island', '#b45309', '#facc15', 'Boss-Arena Workhorse',
    'Iconic bone-crushing predator whose roaring jaw snap breaks armor and scatters lesser carnivores.',
    'theropod', 'apex-jaws', 'melee', 'shockwave', 'Bone-Crushing Rex Roar', 'The classic apex tyrant claims this lane!'),
  spec('ark-spinosaurus', 'Spinosaurus', 'Spino', 'white', 'p', 'River Basin', '#dc2626', '#0ea5e9', 'Hydrated Dual-Stance Hunter',
    'Sail-backed river terror rearing up onto two legs for rapid clawed flurries fueled by ocean spray.',
    'spino', 'apex-jaws', 'melee', 'shockwave', 'Hydrated Quad-Claw Flurry', 'Water surges — the sail rises to strike!'),
  spec('ark-therizinosaurus', 'Therizinosaurus', 'Therizino', 'white', 'p', 'Dense Jungle', '#ca8a04', '#fef08a', 'Tickle Chicken',
    'Deceptively deadly herbivore slashing scythe-long claws straight through saddle and shield plating.',
    'theropod', 'apex-jaws', 'melee', 'shockwave', 'Armor-Piercing Scythe Claws', 'Respect the scythe-claws or get shredded.'),
  spec('ark-rhyniognatha', 'Rhyniognatha', 'Rhynio', 'white', 'p', 'The Swamp', '#059669', '#facc15', 'Apex Aerial Interceptor',
    'Colossal armored swamp dragonfly firing hardening resin bombs and hoisting massive beasts skyward.',
    'arachnid', 'grapple-snare', 'ranged', 'portal', 'Homing Resin Bomb & Snatch', 'Sealed in amber resin — nowhere to fly!'),
  spec('ark-griffin', 'Griffin', 'Griffin', 'white', 'p', 'Ragnarok Cliffs', '#d97706', '#fef3c7', 'Noble Sky Diver',
    'Majestic lion-eagle soaring high above cliffs before dropping into supersonic ground-slam dives.',
    'flyer', 'stealth-pounce', 'hybrid', 'dash', 'Supersonic Dive-Bomb Slam', 'Fold the wings and drop like thunder!'),
  spec('ark-magmasaur', 'Magmasaur', 'Magmasaur', 'white', 'p', 'Gen 1 Volcano', '#ea580c', '#fef08a', 'Living Forge Lizard',
    'Obsidian-plated lava reptile lobbing explosive magma mortars and igniting blinding heatwaves.',
    'golem', 'dragonfire', 'ranged', 'beam', 'Volcanic Searing Magma Lob', 'Pure molten slag rains from the caldera!'),
  spec('ark-ankylosaurus', 'Ankylosaurus', 'Ankylo', 'white', 'p', 'Mountain Slopes', '#78716c', '#fbbf24', 'Living Siege Hammer',
    'Heavy spiked fortress swinging a solid bone club-tail to shatter shields and rock defenses alike.',
    'ankylo', 'seismic-stomp', 'melee', 'shockwave', 'Spiked Tail Shatter', 'Armored back, crushing tail — unbreakable.'),

  // =========================================================================
  // STARTING GREEN BOSSES & ABYSSAL HORRORS
  // =========================================================================
  spec('ark-broodmother', 'Broodmother Lysrix', 'Broodmother', 'green', 'r', 'The Island Boss', '#4d7c0f', '#a3e635', 'Obsidian Arachnid Queen',
    'Titanic bioluminescent spider Queen blanketing battlefields in paralyzing venom webs and Araneo swarms.',
    'arachnid', 'venom-acid', 'ranged', 'portal', 'Venomous Web Cocoon Volley', 'Caught inside the Broodmother’s acidic silk!'),
  spec('ark-reaper', 'Reaper King', 'Reaper King', 'green', 'n', 'Aberration', '#7e22ce', '#a3e635', 'Subterranean Bio-Weapon',
    'Alien armored xenomorph leaping across trenches, whipping acid tail-spines, and shredding armor with tail sweeps.',
    'drake', 'venom-acid', 'hybrid', 'void', 'Acid Tail Spin & Burrow Leap', 'Born in dark radiation — no armor saves you.'),
  spec('ark-manticore', 'The Manticore', 'Manticore', 'green', 'b', 'Scorched Earth Boss', '#b45309', '#c084fc', 'Desert Chimera Boss',
    'Winged lion-bat-scorpion chimera raining sleep-inducing torpor quills from the desert storm.',
    'dragon', 'venom-acid', 'ranged', 'portal', 'Scorpion Tail Torpor Volley', 'One barb of Manticore venom and you fall asleep.'),
  spec('ark-overseer', 'The Overseer', 'Overseer', 'green', 'b', 'Tek Cave Boss', '#38bdf8', '#f43f5e', 'Guardian of Ascension',
    'Floating robotic Tek prism morphing between Guardian forms while firing scorching orbital Defense Unit lasers.',
    'tek', 'lightning-storm', 'ranged', 'lightning', 'Ascension Tek Matrix Beam', 'Protocol initiated: purge the specimen.'),
  spec('ark-voidwyrm', 'Voidwyrm', 'Voidwyrm', 'green', 'n', 'Genesis Part 2', '#6366f1', '#ec4899', 'Corrupted Tek Wyvern',
    'Sleek bionic star-wyvern firing destabilizing Element shock beams that stun riders off mounts.',
    'wyvern', 'lightning-storm', 'hybrid', 'lightning', 'Element Pulse Breath', 'Forged of Tek and Element in deep space.'),
  spec('ark-rockwell', 'Rockwell', 'Rockwell', 'green', 'r', 'Aberration Boss', '#a21caf', '#4ade80', 'Sir Edmund Mutant',
    'Enormous Element-twisted leviathan lashing arena-wide plasma tentacles and raining purple Element bombs.',
    'squid', 'titan-meteor', 'ranged', 'void', 'Element Tentacle Overload', 'Behold my glorious evolution of Element!'),
  spec('ark-carcharodontosaurus', 'Carcharodontosaurus', 'Carcha', 'green', 'p', 'Lost Valley', '#991b1b', '#f97316', 'Bloodrage Butcher',
    'Relentless shark-toothed predator escalating into unstoppable Bloodrage speed and sweeping tail knockbacks.',
    'theropod', 'apex-jaws', 'melee', 'shockwave', 'Bloodrage Shred & Tail Whip', 'Each drop of blood fuels unstoppable fury!'),
  spec('ark-deathworm', 'Deathworm', 'Deathworm', 'green', 'p', 'Scorched Dunes', '#ca8a04', '#78350f', 'Dune Burrowing Terror',
    'Gargantuan ringed desert worm erupting straight upward through sand to swallow unwary travelers.',
    'serpent', 'apex-jaws', 'melee', 'void', 'Subterranean Sand Breach', 'The dunes rumble right beneath your feet...'),
  spec('ark-basilisk', 'Basilisk', 'Basilisk', 'green', 'p', 'Aberration Trenches', '#15803d', '#c084fc', 'Finned Cave Serpent',
    'Giant subterranean viper slithering beneath stone and spitting explosive pools of blinding venom.',
    'serpent', 'venom-acid', 'ranged', 'portal', 'Burrowed Poison Volley', 'Venom blooms where the hidden scales rise.'),
  spec('ark-velonasaur', 'Velonasaur', 'Velonasaur', 'green', 'p', 'Extinction', '#ef4444', '#facc15', 'Living Spine Gatling',
    'Spined Wasteland theropod spinning in place to hail thousands of armor-piercing quill needles.',
    'theropod', 'tek-artillery', 'ranged', 'beam', 'Rapid Spine Gatling Barrage', 'Hold fire? Impossible — release every spine!'),
  spec('ark-tusoteuthis', 'Tusoteuthis', 'Tusoteuthis', 'green', 'p', 'Abyssal Trench', '#be185d', '#38bdf8', 'Vampire Kraken',
    'Titanic deep-sea squid clamping prey in barbed tentacles while blinding pursuers in swirling ink clouds.',
    'squid', 'grapple-snare', 'hybrid', 'void', 'Tentacle Drain & Ink Cloud', 'Dragged down into pitch-black abyssal ink.'),
  spec('ark-karkinos', 'Karkinos', 'Karkinos', 'green', 'p', 'Bioluminescent Cavern', '#2563eb', '#38bdf8', 'Twin-Claw Colossus',
    'Aberrant giant cave crab catapulting across caverns to grab and smash heavy rivals in dual pincers.',
    'crab-turtle', 'grapple-snare', 'hybrid', 'shockwave', 'Colossal Pincer Vault Slam', 'Two steel claws, zero escape.'),
  spec('ark-bloodstalker', 'Bloodstalker', 'Bloodstalker', 'green', 'p', 'Bog Canopy', '#dc2626', '#1e293b', 'Web-Swinging Fiend',
    'Swamp bog arachnid reeling targets straight in on twin crimson silk strands before draining their vitality.',
    'arachnid', 'grapple-snare', 'ranged', 'portal', 'Dual Web Grapple Reel', 'Wait for the tug of crimson silk above!'),

  // =========================================================================
  // REMAINING BOSSES, TITANS & WORLD ALPHA THREATS (RESERVE - ALL SWAPPABLE!)
  // =========================================================================
  spec('ark-forest-titan', 'Forest Titan', 'Forest Titan', 'white', 'r', 'Extinction Titan', '#16a34a', '#a855f7', 'Colossus of the Sunken Grove',
    'Mountainous Element-grown wooden titan whipping massive root-vines and slamming forested earth.',
    'titan', 'titan-meteor', 'hybrid', 'shockwave', 'Sunken Root-Vine Cataclysm', 'Ancient roots burst straight through bedrock!', true),
  spec('ark-ice-titan', 'Ice Titan', 'Ice Titan', 'white', 'r', 'Extinction Titan', '#0ea5e9', '#e0f2fe', 'Frozen Dome Colossus',
    'Frost-armored Extinction titan breathing blinding blizzards and leaping with glacial boulders.',
    'titan', 'frost-breath', 'hybrid', 'shield', 'Glacial Titan Blizzard Leap', 'An avalanche walks in titan form!', true),
  spec('ark-desert-titan', 'Desert Titan', 'Desert Titan', 'white', 'b', 'Extinction Titan', '#facc15', '#38bdf8', 'Sky-Manta Fortress',
    'Colossal levitating sky-ray summoning lightning storm strikes and swirling flocks of corrupted drones.',
    'titan', 'lightning-storm', 'ranged', 'lightning', 'Orbital Storm-Cloud Strike', 'The sky itself darkens with lightning.', true),
  spec('ark-megapithecus', 'Megapithecus', 'Megapithecus', 'green', 'r', 'The Island Boss', '#94a3b8', '#38bdf8', 'Frost Gorilla Guardian',
    'Giant silver-scarred Yeti Guardian hurling mountain-sized frost boulders that shatter formations.',
    'ape', 'seismic-stomp', 'hybrid', 'shockwave', 'Frost Boulder Bombardment', 'The frozen summit breaks beneath its fists!', true),
  spec('ark-rockwell-prime', 'Rockwell Prime', 'Rockwell Prime', 'green', 'q', 'Gen 2 Final Boss', '#c026d3', '#38bdf8', 'Ship-Core Tyrant',
    'Final mutated overlord wielding Exo-Mek-shattering Element lasers and mutagenic spore blasts.',
    'titan', 'titan-meteor', 'ranged', 'void', 'Ascended Element Annihilation', 'The entire colony ship bends to my will!', true),
  spec('ark-moeder', 'Moeder', 'Moeder', 'green', 'r', 'Gen 1 Ocean Boss', '#0d9488', '#818cf8', 'Master of the Ocean',
    'Gargantuan mutated electric ocean serpent unleashing whirlpool surges and paralyzing eel discharges.',
    'ocean-leviathan', 'lightning-storm', 'ranged', 'lightning', 'Abyssal Bio-Electric Whirlpool', 'Shockwaves tear through the abyssal basin!', true),
  spec('ark-crystal-wyvern-queen', 'Crystal Wyvern Queen', 'Crystal Queen', 'green', 'q', 'Crystal Isles Boss', '#f43f5e', '#f472b6', 'Prismatic Matriarch',
    'Luminous crystalline wyvern boss commanding ember, blood, and scalding prismatic crystal storms.',
    'dragon', 'dragonfire', 'ranged', 'beam', 'Prismatic Crystal Tempest', 'Light fractures into scorching flame!', true),
  spec('ark-dinopithecus-king', 'Dinopithecus King', 'Dino King', 'green', 'r', 'Lost Island Boss', '#92400e', '#4ade80', 'Alpha Primate Tyrant',
    'Towering alpha war-baboon smashing cliffs, lobbing Tek-jamming barrages, and rallying troop charges.',
    'ape', 'venom-acid', 'hybrid', 'shockwave', 'Troop Shockwave & Tech Jam', 'Hear the war-chief roar from the ruins!', true),
  spec('ark-fenrisulfr', 'Fenrisúlfr', 'Fenrisúlfr', 'green', 'q', 'Fjordur Final Boss', '#38bdf8', '#a855f7', 'Jotunheim Ice Wolf Boss',
    'Mythical frost wolf boss of Norse legend erupting in freezing ice crystal explosions.',
    'mammal-predator', 'frost-breath', 'hybrid', 'shield', 'Jotunheim Cryo Nova', 'Winter’s end awakens beneath snowy peaks!', true),
  spec('ark-corrupted-master-controller', 'Master Controller', 'Controller', 'green', 'q', 'Gen 1 Final Boss', '#a855f7', '#22d3ee', 'VR Simulation Core',
    'Holographic AI tyrant distorting reality grids and summoning purple Element ray bursts.',
    'tek', 'lightning-storm', 'ranged', 'portal', 'VR Simulation Override', 'Error detected — terminating rogue survivor.', true),
  spec('ark-hati', 'Hati', 'Hati', 'green', 'n', 'Fjordur Mini-Boss', '#60a5fa', '#e0f2fe', 'Moon-Chaser Wolf',
    'Massive celestial shadow-wolf hunting across moonlight frost lanes.',
    'mammal-predator', 'stealth-pounce', 'hybrid', 'dash', 'Moonlit Frost Pounce', 'Even the moon cannot outrun Hati.', true),
  spec('ark-skoll', 'Sköll', 'Sköll', 'white', 'n', 'Fjordur Mini-Boss', '#f97316', '#fde047', 'Sun-Chaser Wolf',
    'Blazing solar wolf scorching enemy packs with incandescent fire pounces.',
    'mammal-predator', 'dragonfire', 'hybrid', 'beam', 'Solar Flare Wolf Dash', 'Twin jaws chase the blazing sun!', true),
  spec('ark-steinbjorn', 'Steinbjörn', 'Steinbjörn', 'white', 'r', 'Fjordur Mini-Boss', '#64748b', '#e2e8f0', 'Petrified Ice Bear',
    'Colossal stone-plated glacial bear withstanding siege fire while unleashing earth-shaking swipes.',
    'bear-sloth', 'seismic-stomp', 'melee', 'shockwave', 'Petrified Glacier Smash', 'Living granite and frost unmoved by blade!', true),
  spec('ark-beyla', 'Beyla', 'Beyla', 'green', 'b', 'Fjordur Mini-Boss', '#eab308', '#84cc16', 'Giant Venom Bee Boss',
    'Monstrous hive queen raining paralytic stinger volleys and acid honey clouds.',
    'arachnid', 'venom-acid', 'ranged', 'portal', 'Royal Hive Poison Swarm', 'The cavern hums with deadly stings.', true),

  // =========================================================================
  // APEX THEROPODS, CARNIVORES & MUTANT HUNTERS (RESERVE)
  // =========================================================================
  spec('ark-allosaurus', 'Allosaurus', 'Allosaurus', 'green', 'n', 'Highlands Pack', '#ea580c', '#7c2d12', 'Alpha Pack Ripper',
    'Nimble pack predator goring prey with serrated teeth that inflict deep crippling bleeds.',
    'theropod', 'apex-jaws', 'melee', 'shockwave', 'Alpha Pack Gore Bleed', 'The pack leader marks you for bleeding.', true),
  spec('ark-carnotaurus', 'Carnotaurus', 'Carno', 'green', 'n', 'Savanna & Mountains', '#dc2626', '#991b1b', 'Horned Bull Charger',
    'Stub-armed horned sprinter delivering violent headbutt gores that shred armor and bleed targets.',
    'theropod', 'seismic-stomp', 'melee', 'shockwave', 'Horned Headbutt Gore', 'Two horns lowering at full charge!', true),
  spec('ark-baryonyx', 'Baryonyx', 'Baryonyx', 'white', 'n', 'Swamps & Rivers', '#0d9488', '#a3e635', 'River Stun Spinner',
    'Amphibious river specialist performing a sweeping tail-whip that paralyzes foes across water lanes without killing.',
    'theropod', 'torpor-control', 'melee', 'shockwave', 'River Tail-Whip Stun', 'One spin in the shallows locks everything!', true),
  spec('ark-ceratosaurus', 'Ceratosaurus', 'Ceratosaur', 'green', 'n', 'ASA Blood Predator', '#b91c1c', '#facc15', 'Horned Venom Stalker',
    'Spined horned theropod injecting crimson venom barbs that trigger berserk blood-frenzy heals.',
    'theropod', 'venom-acid', 'melee', 'shockwave', 'Spined Venom Frenzy', 'Every strike fuels a crimson frenzy!', true),
  spec('ark-acrocanthosaurus', 'Acrocanthosaurus', 'Acro', 'white', 'r', 'Garuga Addition', '#059669', '#fde047', 'Armored Adrenaline Titan',
    'Thick-spined apex brute hunkering down to absorb crushing blows before counter-stomping.',
    'theropod', 'seismic-stomp', 'melee', 'shockwave', 'Adrenaline Roar & Stomp', 'Hit the armor — it only feeds my roar!', true),
  spec('ark-deinosuchus', 'Deinosuchus', 'Deinosuchus', 'green', 'r', 'Swamp Ambush', '#3f6212', '#facc15', 'Giant Swamp Giga-Bite',
    'Bus-sized armored crocodile unhinging colossal jaws for bone-fracturing Gigabite clamps.',
    'croc', 'apex-jaws', 'melee', 'shockwave', 'Gigabite Armor Clamp', 'Still logs in the swamp... until jaws snap.', true),
  spec('ark-megalosaurus', 'Megalosaurus', 'Megalosaur', 'green', 'n', 'Deep Caves', '#4c1d95', '#a78bfa', 'Nocturnal Sleeper Horror',
    'Cave carnivore erupting at night with terrifying jaw strength that grabs and crushes prey.',
    'theropod', 'apex-jaws', 'melee', 'void', 'Midnight Jaw Clamp', 'Pray it stays asleep until dawn.', true),
  spec('ark-fasolasuchus', 'Fasolasuchus', 'Fasola', 'green', 'n', 'ASA Scorched Earth', '#d97706', '#fde68a', 'Dune Sand-Swimmer',
    'Giant armored desert reptile burrowing effortlessly beneath sand before tail-whipping prey.',
    'croc', 'seismic-stomp', 'hybrid', 'shockwave', 'Sand-Swim Tail Ambush', 'Dunes part as armored scales erupt!', true),
  spec('ark-pyromane', 'Pyromane', 'Pyromane', 'white', 'n', 'Scorched Flame', '#f97316', '#fde047', 'Infernal Lion',
    'Blazing lion beast igniting enemies with fiery paw strikes and bursting flame dashes.',
    'mammal-predator', 'dragonfire', 'hybrid', 'dash', 'Flame Dash & Hearth Pounce', 'Claws forged in pure superheat!', true),
  spec('ark-tek-rex', 'Tek Rex', 'Tek Rex', 'white', 'r', 'Bionic Tyrant', '#38bdf8', '#facc15', 'Machined Apex Predator',
    'Glowing cybernetic Tyrannosaurus engineered with reinforced titanium plating and optic lock.',
    'tek', 'apex-jaws', 'melee', 'lightning', 'Bionic Titanium Bite', 'Sensors locked — executing apex bite.', true),
  spec('ark-concavenator', 'Concavenator', 'Concav', 'green', 'n', 'Garuga Addition', '#dc2626', '#fbbf24', 'Hump-Backed Tracker',
    'Agile desert ambush predator lunging rapidly through heat shimmers with hooked foreclaws.',
    'theropod', 'stealth-pounce', 'melee', 'dash', 'Crest-Hump Ambush Lunge', 'Fast across dunes, merciless in dust.', true),
  spec('ark-cryolophosaurus', 'Cryolophosaurus', 'Cryo', 'white', 'b', 'Tundra Ruins', '#0284c7', '#e0f2fe', 'Frost-Crest Spitter',
    'Crested arctic theropod storing slush to blast freezing ice breath cones across battlefields.',
    'theropod', 'frost-breath', 'ranged', 'shield', 'Freezing Slush Spray', 'The frozen crest chills the air!', true),
  spec('ark-dreadnoughtus', 'Dreadnoughtus', 'Dreadnoughtus', 'white', 'q', 'ASA Extinction', '#047857', '#c084fc', 'Titan-Killer Sauropod',
    'Armored super-sauropod swallowing boulders to fire colossal Anti-Titan plasma disruption blasts.',
    'sauropod', 'titan-meteor', 'ranged', 'beam', 'Element-Disrupting Spit Blast', 'Built specifically to bring down Titans!', true),

  // =========================================================================
  // WYVERNS, FLYERS & SKY TITANS (RESERVE)
  // =========================================================================
  spec('ark-ember-wyvern', 'Ember Crystal Wyvern', 'Ember Wyvern', 'white', 'b', 'Crystal Isles', '#f97316', '#facc15', 'Crystalline Flame',
    'Nimble crystal-spined wyvern stacking burning intensity with each soaring flame breath.',
    'wyvern', 'dragonfire', 'ranged', 'beam', 'Escalating Ember Breath', 'Crystal heat grows hotter every strike!', true),
  spec('ark-blood-wyvern', 'Blood Crystal Wyvern', 'Blood Wyvern', 'green', 'b', 'Crystal Isles', '#be123c', '#fda4af', 'Sanguine Crystal',
    'Crimson prismatic wyvern siphoning life energy directly out of targets with bloodstreams.',
    'wyvern', 'venom-acid', 'ranged', 'beam', 'Crimson Blood-Drain Breath', 'Ruby crystal drains every ounce of vigor!', true),
  spec('ark-tropical-wyvern', 'Tropical Crystal Wyvern', 'Tropic Wyvern', 'white', 'b', 'Crystal Isles', '#06b6d4', '#a7f3d0', 'Hydrated Prism',
    'Turquoise water-skimming wyvern blazing fast over oceans while blasting scalding steam jets.',
    'wyvern', 'pack-roar', 'ranged', 'beam', 'Scalding Aqua Jet Breath', 'Skim the waves, soar past the storm!', true),
  spec('ark-managarmr', 'Managarmr', 'Managarmr', 'white', 'n', 'Extinction Snow', '#7dd3fc', '#f8fafc', 'Jet-Boosted Frost Draker',
    'Supersonic jet-propelled ice wyrm dashing mid-air and freezing targets solid from long range.',
    'drake', 'frost-breath', 'ranged', 'dash', 'Jet-Boost Ice Beam Dive', 'Gone in a frost flash — frozen solid!', true),
  spec('ark-astrocetus', 'Astrocetus', 'Astrocetus', 'white', 'q', 'Lunar Space Whale', '#4f46e5', '#f472b6', 'Hyperjump Space Whale',
    'Mystical cosmic whale drifting through starlight, hyperjumping over obstructions with orbital bombs.',
    'ocean-leviathan', 'titan-meteor', 'ranged', 'void', 'Hyperjump Orbital Drop', 'Drift through void, crash down like a star!', true),
  spec('ark-astrodelphis', 'Astrodelphis', 'Astrodelphis', 'white', 'n', 'Starwing Dolphin', '#06b6d4', '#facc15', 'Starwing Interceptor',
    'Cyber-winged cosmic dolphin executing barrel rolls and firing lock-on Tek star-missiles.',
    'tek', 'tek-artillery', 'ranged', 'lightning', 'Tek Homing Star-Missile', 'Barrel roll engaged — lasers hot!', true),
  spec('ark-desmodus', 'Desmodus', 'Desmodus', 'green', 'n', 'Fjordur Caverns', '#881337', '#e2e8f0', 'Vampire Cavern Bat',
    'Giant night-stealth bat clinging to cavern roofs invisibly while shrieking ultrasonic shockwaves.',
    'bat', 'stealth-pounce', 'hybrid', 'void', 'Ultrasonic Screech & Drain', 'Hear the echo? The bat is already diving!', true),
  spec('ark-quetzal', 'Quetzal', 'Quetzalcoatlus', 'white', 'r', 'High Stratosphere', '#0369a1', '#fcd34d', 'Sky Fortress Carrier',
    'Giraffe-necked giant pterosaur cruising high above the clouds to airlift allies safely out of danger.',
    'flyer', 'carrier-transport', 'hybrid', 'portal', 'Stratosphere Ally Airlift', 'A sky-carrier anchored above the clouds.', true),
  spec('ark-argentavis', 'Argentavis', 'Argie', 'white', 'b', 'Mountain Crags', '#94a3b8', '#f59e0b', 'Talon Sky Hauler',
    'Massive mountain eagle scooping up frontline raiders in steel talons and healing after kills.',
    'flyer', 'grapple-snare', 'hybrid', 'dash', 'Talon Snatch & Feast', 'The workhorse ruler of mountain skies!', true),
  spec('ark-tapejara', 'Tapejara', 'Tapejara', 'white', 'b', 'Redwood Canopy', '#ec4899', '#facc15', 'Crested Sky Strafer',
    'Maneuverable crested flyer darting sideways and latching seamlessly onto cliff faces.',
    'flyer', 'stealth-pounce', 'hybrid', 'dash', 'Omni-Directional Strafe', 'Turn on a dime mid-air!', true),
  spec('ark-pteranodon', 'Pteranodon', 'Ptera', 'white', 'n', 'Coastal Cliffs', '#0ea5e9', '#fef08a', 'Barrel-Roll Scout',
    'Lightning-quick crested pterosaur piercing armor lines with high-speed spinning barrel rolls.',
    'flyer', 'stealth-pounce', 'melee', 'dash', 'Supersonic Barrel Roll', 'First wings in the sky, fastest pick!', true),
  spec('ark-tropeognathus', 'Tropeognathus', 'Tropeo', 'white', 'b', 'Crystal Skies', '#dc2626', '#cbd5e1', 'Jet-Engine Pterosaur',
    'Rocket-boosted aerial flak hunter shredding flyers and firing explosive flak grenades.',
    'flyer', 'tek-artillery', 'ranged', 'beam', 'Afterburner Flak Cannon', 'Afterburners lit — bogey locked!', true),
  spec('ark-pelagornis', 'Pelagornis', 'Pelagornis', 'white', 'p', 'Open Seas', '#e2e8f0', '#0284c7', 'Sea-Skimming Scout',
    'Web-winged seabird gliding effortlessly across ocean swells to ferry scouts and patrol sea lanes.',
    'flyer', 'carrier-transport', 'melee', 'dash', 'Ocean Wave Escort Glide', 'Never tires over open ocean water!', true),
  spec('ark-lymantria', 'Lymantria', 'Lymantria', 'green', 'p', 'Scorched Dunes', '#a3e635', '#78350f', 'Spore-Cloud Moth',
    'Gentle desert moth dusting pursuing predators in choking green paralytic spore clouds without lethal force.',
    'arachnid', 'torpor-control', 'ranged', 'portal', 'Paralytic Spore Trail', 'Choke on desert moth spores and slow down.', true),
  spec('ark-giant-bee', 'Giant Queen Bee', 'Queen Bee', 'white', 'b', 'Redwood Hives', '#facc15', '#78350f', 'Hive Matriarch',
    'Massive queen bee summoning loyal armored drone guards that slow and lock attackers.',
    'arachnid', 'torpor-control', 'ranged', 'portal', 'Armored Honey-Drone Swarm', 'Strike the hive and face the swarm!', true),
  spec('ark-yi-ling', 'Yi Ling', 'Yi Ling', 'white', 'n', 'ASA Aberration', '#14b8a6', '#f43f5e', 'Gliding Dart Raptor',
    'Membrane-winged cave gliding theropod firing razor-sharp venomous feather-dart barrages.',
    'raptor', 'tek-artillery', 'ranged', 'dash', 'Razor Feather-Dart Volley', 'Glide low, launch spikes from above!', true),
  spec('ark-seeker', 'Seeker', 'Seeker', 'green', 'n', 'Aberration', '#7e22ce', '#facc15', 'Charge-Hungry Winged Fiend',
    'Alien squid-winged predator supercharged by light beams to dive fiercely on illuminated targets.',
    'bat', 'lightning-storm', 'melee', 'void', 'Charge-Amped Ambush Dive', 'Turn off your Charge light... too late!', true),

  // =========================================================================
  // PACK HUNTERS, MUTANTS, CAVE TERROR & ROBOTS (RESERVE)
  // =========================================================================
  spec('ark-raptor', 'Velociraptor', 'Raptor', 'green', 'n', 'Island Jungles', '#dc2626', '#fbbf24', 'Alpha Pounce Striker',
    'Swift pack hunter pinning unsuspecting rivals flat beneath sickle claws while rallying nearby raptors.',
    'raptor', 'stealth-pounce', 'melee', 'dash', 'Alpha Pack Pin Pounce', 'Clever pack hunter — watch the tall grass!', true),
  spec('ark-tek-raptor', 'Tek Raptor', 'Tek Raptor', 'white', 'n', 'Cyber-Jungle', '#0ea5e9', '#a855f7', 'Bionic Pack Leaper',
    'Neon-lit robotic raptor surging across terrain with high-precision servo-powered leaps.',
    'tek', 'stealth-pounce', 'melee', 'lightning', 'Servo Overdrive Pounce', 'Optical sensors synced — engaging!', true),
  spec('ark-deinonychus', 'Deinonychus', 'Deinonychus', 'white', 'n', 'Valguero Chalk', '#f59e0b', '#e2e8f0', 'Feathered Boss-Shredder',
    'Cliff-climbing feathered raptor latching right onto giants to stack percentage-bleed slashes.',
    'raptor', 'apex-jaws', 'melee', 'dash', 'Cliff-Leap Latch Shred', 'Size means nothing to stacking bleed!', true),
  spec('ark-direwolf', 'Direwolf', 'Direwolf', 'white', 'n', 'Arctic Tundra', '#cbd5e1', '#ef4444', 'Pack Alpha Hound',
    'Saddleless winter wolf sniffing out hidden threats and howling pack-wide fury buffs.',
    'mammal-predator', 'pack-roar', 'melee', 'dash', 'Alpha Pack Sniff & Howl', 'The pack runs strongest together!', true),
  spec('ark-sabertooth', 'Sabertooth', 'Sabertooth', 'white', 'n', 'Mountain Ridges', '#b45309', '#f8fafc', 'Fang-Tooth Cat',
    'Nimble alpine big cat leaping smoothly over jagged rocks with razor saber-fangs.',
    'mammal-predator', 'apex-jaws', 'melee', 'dash', 'Alpine Saber Pounce', 'Born for jagged peaks and clean kills.', true),
  spec('ark-thylacoleo', 'Thylacoleo', 'Thyla', 'white', 'n', 'Redwoods Canopy', '#a16207', '#dc2626', 'Redwood Drop Bear',
    'Tree-clinging marsupial lion famous for launching off trunks to latch prey and carve deep bleeds.',
    'mammal-predator', 'stealth-pounce', 'melee', 'dash', 'Redwood Tree-Drop Pounce', 'Never fly carelessly beneath the Redwoods!', true),
  spec('ark-kaprosuchus', 'Kaprosuchus', 'Kapro', 'green', 'n', 'Swamp Waters', '#65a30d', '#f59e0b', 'Swamp Lunge Gator',
    'Spring-legged marsh crocodile rocketing through mist to snatch riders straight into lethal jaws.',
    'croc', 'grapple-snare', 'melee', 'dash', 'Water-Vault Ambush Grab', 'Launch out of murky swamp like a missile!', true),
  spec('ark-sarco', 'Sarcosuchus', 'Sarco', 'green', 'p', 'Marsh & Coast', '#15803d', '#86efac', 'Death-Roll Crocodilian',
    'Armored river giant darting rapidly through currents with a disorienting Death Roll snap.',
    'croc', 'apex-jaws', 'melee', 'shockwave', 'Aquatic Lunge & Death Roll', 'One death roll breaks every defense!', true),
  spec('ark-ravager', 'Ravager', 'Ravager', 'green', 'n', 'Aberration Ziplines', '#1e293b', '#4ade80', 'Zipline Cave Wolf',
    'Serrated-jaw cave hound racing effortlessly across ziplines with bleeding pack assaults.',
    'mammal-predator', 'apex-jaws', 'melee', 'dash', 'Zipline Pack Gore', 'Above on cables, below in teeth!', true),
  spec('ark-hyaenodon', 'Hyaenodon', 'Hyaenodon', 'green', 'p', 'Savanna & Redwoods', '#78716c', '#ef4444', 'Blood-Frenzied Scavenger',
    'Pack-cackling hyena gaining fierce speed and heals after tearing down weakened rivals.',
    'mammal-predator', 'pack-roar', 'melee', 'dash', 'Pack Frenzy Scavenge', 'Smells wounded armor from across the map.', true),
  spec('ark-terror-bird', 'Terror Bird', 'Terror Bird', 'green', 'n', 'Redwood Glades', '#ca8a04', '#dc2626', 'Gliding Flightless Predator',
    'Sprinting giant beak bird flapping across ravines in long low-altitude ambush glides.',
    'raptor', 'stealth-pounce', 'melee', 'dash', 'Ravine Glide Ambush', 'Sprint fast, glide far, strike hard!', true),
  spec('ark-pulmonoscorpius', 'Pulmonoscorpius', 'Scorpion', 'green', 'p', 'Caves & Desert', '#991b1b', '#f59e0b', 'Torpor Cave Scorpion',
    'Armored giant scorpion arching an overhead stinger to flood attackers with non-lethal knockout torpor.',
    'arachnid', 'torpor-control', 'melee', 'portal', 'Overhead Knockout Sting', 'Watch the stinger curve overhead!', true),
  spec('ark-araneo', 'Araneo', 'Araneo', 'green', 'p', 'Deep Caverns', '#4c1d95', '#a3e635', 'Cave Silk Stalker',
    'Dungeon spider spitting sticky paralyzing silk webs to freeze advancing scouts in place.',
    'arachnid', 'torpor-control', 'ranged', 'portal', 'Sticky Web Ensnare', 'One spray of silk stops a charge cold.', true),
  spec('ark-arthropluera', 'Arthropluera', 'Arthro', 'green', 'b', 'Toxic Caverns', '#84cc16', '#dc2626', 'Armor-Melting Centipede',
    'Spined giant cave centipede spitting corrosive acid that dissolves shields, metal, and Tek armor alike.',
    'serpent', 'venom-acid', 'ranged', 'portal', 'Corrosive Armor-Melt Spit', 'Steel melts before cave acid!', true),
  spec('ark-titanoboa', 'Titanoboa', 'Titanoboa', 'green', 'p', 'Swamp & Caves', '#3f6212', '#facc15', 'Torpor Swamp Boa',
    'Frilled prehistoric swamp serpent delivering numbing paralytic torpor fangs to immobilize threats.',
    'serpent', 'torpor-control', 'melee', 'portal', 'Frilled Torpor Fang', 'Frill flares wide before sleep venom lands.', true),
  spec('ark-mantis', 'Mantis', 'Mantis', 'white', 'n', 'Desert Sands', '#16a34a', '#fde047', 'Blade-Wielding Stalker',
    'Sandswept giant insect vaulting in blistering leaping slashes with dual forelimbs.',
    'arachnid', 'apex-jaws', 'melee', 'dash', 'Dual-Claw Leap Cleave', 'A flash of green chitin and twin blades!', true),
  spec('ark-ferox', 'Ferox', 'Ferox', 'white', 'n', 'Gen 1 Arctic', '#a855f7', '#38bdf8', 'Element Berserker',
    'Element-fueled monstrous berserker smashing frozen ground with fist slams and rock throws.',
    'ape', 'titan-meteor', 'hybrid', 'shockwave', 'Element Addiction Smash', 'Feed it Element and stand well clear!', true),
  spec('ark-nameless', 'Nameless', 'Nameless', 'green', 'p', 'Aberration Dark', '#475569', '#c084fc', 'Shadow Pack Lurker',
    'Bioluminescent subterranean horror rising from dark stone to swarm anything lacking Charge light.',
    'drake', 'stealth-pounce', 'melee', 'void', 'Darkness Pack Emergence', 'Keep your glow-light burning bright...', true),
  spec('ark-enforcer', 'Enforcer', 'Enforcer', 'white', 'n', 'Extinction City', '#0ea5e9', '#e0f2fe', 'Anti-Corruption Construct',
    'Element-forged guardian scout blinking instantly across tiles to shred corrupted beasts.',
    'tek', 'stealth-pounce', 'hybrid', 'lightning', 'Short-Range Tek Blink', 'Corrupted signature detected — blinking.', true),
  spec('ark-thorny-dragon', 'Thorny Dragon', 'Thorny Dragon', 'white', 'p', 'Scorched Desert', '#d97706', '#a3e635', 'Tranquil Spine Lizard',
    'Spiny desert reptile firing long-range tranquilizing tail quills straight from its back.',
    'croc', 'torpor-control', 'ranged', 'portal', 'Tranquil Tail Quill Volley', 'Spikes loaded — stay back or sleep!', true),
  spec('ark-fenrir', 'Fenrir', 'Fenrir', 'white', 'n', 'Fjordur Companion', '#38bdf8', '#f8fafc', 'Mythic Frost Armor Wolf',
    'Runic Norse ice wolf wrapping itself in crystalline armor while unleashing chilling cryo bites.',
    'mammal-predator', 'frost-breath', 'melee', 'shield', 'Runic Ice Armor Bite', 'Forged in Asgardian frost!', true),
  spec('ark-andrewsarchus', 'Andrewsarchus', 'Andrewsarchus', 'white', 'r', 'Fjordur Beast', '#78350f', '#fbbf24', 'Armored Turret Hog',
    'Plated armored boar-beast barreling forward with rapid minigun-saddle suppressing fire.',
    'mammal-tank', 'tek-artillery', 'ranged', 'beam', 'Saddle Minigun Drift', 'Armor plating meets heavy brass.', true),
  spec('ark-dinopithecus', 'Dinopithecus', 'Dinopithecus', 'green', 'n', 'Lost Island Troop', '#64748b', '#ef4444', 'Tech-Jamming Baboon',
    'Athletic wall-climbing troop monkey disabling enemy shields and Tek systems with foul throws.',
    'ape', 'venom-acid', 'hybrid', 'portal', 'Tek-Disabling Troop Strike', 'No Tek shields work around this troop!', true),
  spec('ark-armadoggo', 'Armadoggo', 'Armadoggo', 'white', 'p', 'ASA Extinction', '#94a3b8', '#38bdf8', 'Armored Companion Hound',
    'Tactical plated wasteland hound rushing in to bodyguard-swap and shield threatened allies.',
    'mammal-predator', 'fortress-bastion', 'melee', 'shield', 'Armored Sentinel Guard', 'Loyal through the deepest wasteland.', true),
  spec('ark-cyclops', 'Cyclops', 'Cyclops', 'green', 'r', 'Astraeos Myth', '#b45309', '#ef4444', 'Colossal One-Eyed Giant',
    'Mythic Greek giant striding across stone ruins to hurl massive boulders through defenses.',
    'titan', 'seismic-stomp', 'hybrid', 'shockwave', 'Colossal Titan Club Smash', 'A giant out of ancient myth!', true),
  spec('ark-minotaurus', 'Minotaurus', 'Minotaurus', 'green', 'n', 'Astraeos Labyrinth', '#991b1b', '#facc15', 'Labyrinth Horned Brute',
    'Snorting horned labyrinth beast crashing through gates with devastating heavy gore swings.',
    'ape', 'seismic-stomp', 'melee', 'shockwave', 'Labyrinth Horned Gore', 'Every corridor leads to its horns.', true),
  spec('ark-dilophosaur', 'Dilophosaur', 'Dilo', 'green', 'p', 'Island Beaches', '#16a34a', '#facc15', 'Frilled Venom Spitter',
    'Crested frilled ambush hunter blinding and locking careless scouts with sticky green spit.',
    'raptor', 'torpor-control', 'ranged', 'portal', 'Blinding Frill Spit Lock', 'Hear the frill snap open — shield your eyes!', true),
  spec('ark-pachy', 'Pachy', 'Pachy', 'white', 'p', 'Jungle Hills', '#a16207', '#fef08a', 'Bone-Dome Charger',
    'Thick-skulled battering dinosaur charging downhill to knock threats cleanly off their feet.',
    'ceratops', 'seismic-stomp', 'melee', 'shockwave', 'Bone-Dome Knockback Ram', 'Thick skull beats steel any day.', true),
  spec('ark-dimetrodon', 'Dimetrodon', 'Dimetrodon', 'white', 'p', 'Swamp Edges', '#0d9488', '#fde047', 'Thermal Sail Regulator',
    'Gentle sail-backed hatchery regulator radiating protective thermal insulation across nearby allies.',
    'spino', 'healer-sanctuary', 'melee', 'shield', 'Solar Sail Thermal Ward', 'Steady warmth shields the whole clutch.', true),

  // =========================================================================
  // TITANOSAURS, HERBIVORE TANKS, GOLEMS & TEK STRIDERS (RESERVE)
  // =========================================================================
  spec('ark-titanosaur', 'Titanosaur', 'Titanosaur', 'white', 'q', 'Walking Mountain', '#475569', '#facc15', 'Mountain-Back Behemoth',
    'The mightiest walking herbivore alive, leveling bases and scattering enemies with seismic stomps.',
    'sauropod', 'titan-meteor', 'melee', 'shockwave', 'Mountain-Shaking Stomp', 'The very horizon moves when it walks.', true),
  spec('ark-brontosaurus', 'Brontosaurus', 'Bronto', 'white', 'r', 'Plains Leviathan', '#64748b', '#4ade80', 'Sweeping Tail Titan',
    'Towering long-necked sauropod sweeping battle-lines back with colossal tail blows.',
    'sauropod', 'seismic-stomp', 'melee', 'shockwave', 'Sweeping Tail Wave', 'Clear the path — one tail swing clears rows.', true),
  spec('ark-diplodocus', 'Diplodocus', 'Diplo', 'white', 'p', 'Redwood Meadows', '#15803d', '#bbf7d0', '0-Damage Shove Express',
    'Gentle long-necked bus-beast dealing zero lethal damage, harmlessly nudging enemies away and barricading lanes.',
    'sauropod', 'fortress-bastion', 'melee', 'shockwave', 'Express Harmless Shove', 'Zero damage — just a friendly nose-nudge!', true),
  spec('ark-amargasaurus', 'Amargasaurus', 'Amarga', 'white', 'b', 'Lost Island', '#0ea5e9', '#f97316', 'Twin-Sail Thermal Sauropod',
    'Spined dual-sail sauropod launching thermal armor-melting spikes or freezing frost shards.',
    'sauropod', 'dragonfire', 'ranged', 'beam', 'Thermal Armor-Melt Spikes', 'Fire and ice erupt from twin sails!', true),
  spec('ark-paraceratherium', 'Paraceratherium', 'Paracer', 'white', 'r', 'Mobile Siege Rhino', '#78716c', '#fbbf24', 'Plains Fortress Tower',
    'Towering hornless siege mammal serving as a mobile fortress bastion that shields allies and erects barricades.',
    'mammal-tank', 'fortress-bastion', 'melee', 'shield', 'Mobile Platform Bastion', 'March forward like a living castle wall.', true),
  spec('ark-triceratops', 'Triceratops', 'Trike', 'white', 'p', 'Coastal Plains', '#b45309', '#fef08a', 'Three-Horned Bastion',
    'Frilled three-horned tank lowering its armored crest for Rivalry charges that stun predators.',
    'ceratops', 'seismic-stomp', 'melee', 'shockwave', 'Three-Horned Rivalry Charge', 'Hold the line — crest down, horns forward!', true),
  spec('ark-tek-triceratops', 'Tek Triceratops', 'Tek Trike', 'white', 'r', 'Bionic Bastion', '#38bdf8', '#facc15', 'Cyber Horn Wall',
    'Energized bionic Triceratops locking shields with hard-light armor plating.',
    'tek', 'seismic-stomp', 'melee', 'lightning', 'Bionic Hard-Light Ram', 'Full servo charge on three horns!', true),
  spec('ark-stegosaurus', 'Stegosaurus', 'Stego', 'white', 'r', 'Island Valleys', '#4d7c0f', '#facc15', 'Hardened Plate Tank',
    'Plate-backed herbivore shifting into Hardened Defense plates to bodyguard allies, reflect attackers, and raise lane walls.',
    'stego', 'fortress-bastion', 'melee', 'shield', 'Hardened Plate Fortress', 'No dismounts allowed past these plates!', true),
  spec('ark-tek-stegosaurus', 'Tek Stegosaurus', 'Tek Stego', 'white', 'r', 'Bionic Plate Fortress', '#60a5fa', '#22d3ee', 'Energized Dorsal Array',
    'Neon-plated Tek Stegosaurus projecting magnetic hard-light deflection domes and lane walls.',
    'tek', 'fortress-bastion', 'melee', 'shield', 'Dorsal Shield Array', 'Titanium dorsal plates engaged!', true),
  spec('ark-doedicurus', 'Doedicurus', 'Doedi', 'white', 'r', 'Canyon Slopes', '#78716c', '#e2e8f0', 'Rolling Stone Fortress',
    'Armored glyptodont curling into an indestructible stone shell, interposing for allies and raising stone barricades.',
    'ankylo', 'fortress-bastion', 'melee', 'shield', 'Armored Curl Stone Bastion', 'Curl up tight — nothing pierces this shell!', true),
  spec('ark-kentrosaurus', 'Kentrosaurus', 'Kentro', 'green', 'p', 'Spiked Savannah', '#ca8a04', '#dc2626', 'Spiked Reflect Impale',
    'Bristling razor-spined stegosaur impaling attackers and reflecting damage straight back.',
    'stego', 'apex-jaws', 'melee', 'shockwave', 'Razor Spine Impale', 'Bite down if you dare — bleed on the spikes!', true),
  spec('ark-mammoth', 'Woolly Mammoth', 'Mammoth', 'white', 'r', 'Frozen North', '#92400e', '#e0f2fe', 'War-Drum Tundra Giant',
    'Tusked tundra colossus trumpeting stamina-draining war calls while shattering shields with massive tusks.',
    'mammal-tank', 'seismic-stomp', 'melee', 'shockwave', 'Tundra Trumpet & Tusk Sweep', 'Trumpet the march across the snow!', true),
  spec('ark-woolly-rhino', 'Woolly Rhino', 'Woolly Rhino', 'white', 'n', 'Tundra Plains', '#713f12', '#f8fafc', 'Juggernaut Charge Horn',
    'Fur-plated horned rhino building unstoppable sprint momentum until one gore shatters kings’ guards.',
    'mammal-tank', 'apex-jaws', 'melee', 'dash', 'Full-Momentum Gore', 'Once up to speed, nothing stops that horn!', true),
  spec('ark-chalicotherium', 'Chalicotherium', 'Chalico', 'green', 'b', 'Snowy Groves', '#78350f', '#cbd5e1', 'Boulder Mortar Beast',
    'Clawed ape-horse uprooting massive chunks of earth to hurl shattering boulder artillery.',
    'mammal-tank', 'titan-meteor', 'ranged', 'shockwave', 'Uprooted Boulder Mortar', 'Incoming stone straight from the treeline!', true),
  spec('ark-gigantopithecus', 'Gigantopithecus', 'Bigfoot', 'white', 'n', 'Redwood Floor', '#9a3412', '#fef08a', 'Armored Ape Grappler',
    'Massive Sasquatch warrior sporting heavy armor helmets while hurling allies or smashing skulls.',
    'ape', 'seismic-stomp', 'melee', 'shockwave', 'Heavy Helmet Grappler Throw', 'Grab, spin, launch across the clearing!', true),
  spec('ark-gigantoraptor', 'Gigantoraptor', 'Gigantoraptor', 'white', 'b', 'ASA Nest Guardian', '#ea580c', '#fef08a', 'Feathered Nest Guard',
    'Giant feathered ostrich-like guardian fanning sweeping threat plumage to rally and protect allies.',
    'raptor', 'pack-roar', 'hybrid', 'shield', 'Guardian Plumage Rally', 'Step near the nest and face the feathers!', true),
  spec('ark-morellatops', 'Morellatops', 'Morellatops', 'white', 'p', 'Scorched Oasis', '#d97706', '#38bdf8', 'Desert Camel Sanctuary',
    'Water-storing desert camel refreshing, cleansing, and shielding allied formations through sandstorms.',
    'ceratops', 'healer-sanctuary', 'melee', 'shield', 'Oasis Water Reserve Ward', 'Water reserve full — mend the caravan!', true),
  spec('ark-iguanodon', 'Iguanodon', 'Iguanodon', 'white', 'n', 'Forest Trails', '#16a34a', '#fde047', 'Endless-Sprint Pathfinder',
    'Agile herbivore sprinting endlessly on four legs to scout routes, swap allies out of danger, and escort flanks.',
    'ceratops', 'carrier-transport', 'melee', 'dash', 'Unlimited Sprint Scout', 'Run forever — carry the flank safely!', true),
  spec('ark-pachyrhinosaurus', 'Pachyrhinosaurus', 'Pachyrhino', 'white', 'b', 'Northern Mist', '#65a30d', '#f472b6', 'Pheromone Fog Caster',
    'Thick-bossed ceratopsian venting calming pheromone clouds that pacify and lock enemies without killing.',
    'ceratops', 'torpor-control', 'ranged', 'portal', 'Calming Pheromone Cloud', 'Breathe deep — aggression just vanished.', true),
  spec('ark-parasaur', 'Parasaur', 'Parasaur', 'white', 'p', 'River Shoals', '#22c55e', '#facc15', 'Sonar Threat Scout',
    'Loyal crested scout pinging hidden ambushes with ultrasonic honks to lock foes and guard allies.',
    'ceratops', 'carrier-transport', 'ranged', 'shield', 'Sonar Ambush Ping', 'Warning honk! Enemy locked in flank!', true),
  spec('ark-tek-parasaur', 'Tek Parasaur', 'Tek Parasaur', 'white', 'p', 'Neon Plains', '#0ea5e9', '#a855f7', 'Cyber Scout',
    'Luminous robotic scout scanning threat zones, sonar-locking attackers, and escorting allies.',
    'tek', 'carrier-transport', 'ranged', 'lightning', 'Laser Sonar Scan', 'Threat perimeter highlighted & locked.', true),
  spec('ark-procoptodon', 'Procoptodon', 'Roo', 'white', 'n', 'Grasslands', '#a16207', '#facc15', 'Pouch Carrier Hopper',
    'Giant prehistoric kangaroo vaulting over walls to carry friendly teammates safely in its pouch.',
    'mammal-predator', 'carrier-transport', 'hybrid', 'dash', 'Outback Pouch Carry', 'Hop into the pouch — leaping over danger!', true),
  spec('ark-roll-rat', 'Roll Rat', 'Roll Rat', 'white', 'n', 'Aberration', '#78350f', '#4ade80', 'Saddled Boulder Roller',
    'Subterranean mole-beast curling into an unstoppable armored wheel bursting past shields.',
    'mammal-tank', 'seismic-stomp', 'melee', 'dash', 'High-Speed Cave Roll', 'Armored saddle curling up — clear the track!', true),
  spec('ark-gacha', 'Gacha', 'Gacha', 'white', 'r', 'Sunken Forest', '#0d9488', '#c084fc', 'Crystal-Backed Sloth',
    'Gentle giant sloth sprouting shimmering Element crystal barricades and shielding adjacent teammates.',
    'bear-sloth', 'fortress-bastion', 'melee', 'shield', 'Element Crystal Barricade', 'Sparkling crystal walls absorb the blow.', true),
  spec('ark-gasbags', 'Gasbags', 'Gasbags', 'white', 'n', 'Extinction Sky', '#a855f7', '#e0f2fe', 'Inflatable Air Hauler',
    'Bullet-sponge bulbous caterpillar-beast soaking impacts and inhaling air to blow invaders harmlessly back.',
    'mammal-tank', 'fortress-bastion', 'hybrid', 'shockwave', 'Compressed Gale Blowback', 'Huff deep — blow the whole vanguard away!', true),
  spec('ark-rock-elemental', 'Rock Elemental', 'Rock Golem', 'green', 'r', 'Scorched Mountains', '#78716c', '#f59e0b', 'Living Stone Siege',
    'Living boulder titan disguised as an innocent rock before tossing mountainous stone mortars.',
    'golem', 'titan-meteor', 'ranged', 'shockwave', 'Boulder Toss Siege', 'Wait — that boulder just stood up!', true),
  spec('ark-ice-golem', 'Ice Golem', 'Ice Golem', 'white', 'r', 'Valguero Tundra', '#38bdf8', '#f8fafc', 'Glacial Rock Colossus',
    'Permafrost crystal golem firing freezing boulders and absorbing catastrophic impacts.',
    'golem', 'frost-breath', 'ranged', 'shield', 'Permafrost Boulder Throw', 'Solid mountain ice — cold and immovable!', true),
  spec('ark-chalk-elemental', 'Chalk Elemental', 'Chalk Golem', 'green', 'r', 'Valguero Cliffs', '#cbd5e1', '#64748b', 'Whitecliff Colossus',
    'Pale monolithic chalk golem erupting from white cliffs to bombard trenches.',
    'golem', 'titan-meteor', 'ranged', 'shockwave', 'Chalkcliff Bombardment', 'Cliffs awaken and smash the valley.', true),
  spec('ark-tek-stryder', 'Tek Stryder', 'Tek Stryder', 'white', 'r', 'Genesis Part 2', '#2563eb', '#22d3ee', 'Hard-Light Shield Rig',
    'Four-legged spacewalker deploying hard-light force-field barricades, ally domes, and non-lethal pulse repels.',
    'tek', 'fortress-bastion', 'ranged', 'shield', 'Hard-Light Shield & Pulse Rig', 'Shield projector online — barricade raised!', true),
  spec('ark-maewing', 'Maewing', 'Maewing', 'white', 'n', 'Gen 2 Nursery', '#14b8a6', '#facc15', 'Nursery Glider Carrier',
    'Sugar-gliding platypus nursing and airlifting allies swiftly across battlefields into safety.',
    'flyer', 'carrier-transport', 'hybrid', 'dash', 'Nursery Basket Airlift', 'Tuck in — gliding safely to cover!', true),
  spec('ark-maeguana', 'Maeguana', 'Maeguana', 'white', 'n', 'ASA Extinction', '#10b981', '#a855f7', 'Scaled Aerial Carrier',
    'Feathered scaly glider ferrying allies through canyon updrafts out of enemy ambush.',
    'drake', 'carrier-transport', 'hybrid', 'dash', 'Scaled Canyon Airlift', 'Ride the updraft safely past enemy lines!', true),
  spec('ark-equus', 'Equus', 'Equus', 'white', 'n', 'Savanna & Highlands', '#d97706', '#f8fafc', 'Lasso & Knockout Steed',
    'Swift striped mustang delivering non-lethal back-leg knockout kicks and snagging raiders by lasso.',
    'mammal-tank', 'torpor-control', 'melee', 'dash', 'Lasso Snag & Torpor Kick', 'Lasso tight — one rear kick knocks them cold!', true),
  spec('ark-unicorn', 'Unicorn', 'Unicorn', 'white', 'b', 'Rare Highlands', '#f8fafc', '#f472b6', 'Mystic Horned Healer',
    'Snow-white mythical horned horse blessing allied formations with rainbow purification and protective wards.',
    'mammal-tank', 'healer-sanctuary', 'hybrid', 'shield', 'Mythic Unicorn Blessing', 'A rare beacon of luck guards this rank!', true),
  spec('ark-bison', 'Bison', 'Bison', 'white', 'r', 'ASA Ragnarok', '#78350f', '#fbbf24', 'Plains Herd Charger',
    'Heavy-shouldered horned tundra bull crashing cleanly through shields in herd momentum.',
    'mammal-tank', 'seismic-stomp', 'melee', 'shockwave', 'Stampede Horn Ram', 'Nothing out-pushes a charging herd bull.', true),
  spec('ark-oasisaur', 'Oasisaur', 'Oasisaur', 'white', 'k', 'ASA Scorched Earth', '#0d9488', '#4ade80', 'Floating Island Sanctuary',
    'Levitation-borne sky turtle reviving fallen allies atop its palm-covered shell and shielding whole formations.',
    'crab-turtle', 'healer-sanctuary', 'ranged', 'portal', 'Oasis Revival & Levitation', 'A flying sanctuary where hope never dies.', true),
  spec('ark-dire-bear', 'Dire Bear', 'Dire Bear', 'white', 'r', 'Redwood & Tundra', '#78350f', '#f59e0b', 'Sprint-Fury Grizzly',
    'Lethal heavy grizzly accelerating to sprint-speed before tearing armor wide open with giant paws.',
    'bear-sloth', 'apex-jaws', 'melee', 'shockwave', 'Heavy Grizzly Gore Swipe', 'Starts slow... ends everything like a truck!', true),
  spec('ark-megatherium', 'Megatherium', 'Megatherium', 'white', 'r', 'Redwood & Snow', '#92400e', '#ef4444', 'Bug-Slayer Giant Sloth',
    'Colossal ground sloth unleashing Broodmother-shredding frenzy power slams.',
    'bear-sloth', 'apex-jaws', 'melee', 'shockwave', 'Insect-Killer Rage Slam', 'One bug squashed — unstoppable strength unlocked!', true),
  spec('ark-daeodon', 'Daeodon', 'Daeodon', 'white', 'b', 'Snowy Wastes', '#991b1b', '#4ade80', 'Boss-Arena Healer Pig',
    'Dedicated arena medic projecting glowing emerald healing mist that cleanses and shields entire formations.',
    'mammal-tank', 'healer-sanctuary', 'ranged', 'shield', 'Emerald Healing Aura', 'Green healing mist keeps the whole army standing!', true),
  spec('ark-castoroides', 'Castoroides', 'Giant Beaver', 'white', 'p', 'River Dams', '#92400e', '#38bdf8', 'Armored Dam Builder',
    'Plank-toothed giant beaver building timber barricades to block sliders and slapping invaders away harmlessly.',
    'mammal-tank', 'fortress-bastion', 'melee', 'shield', 'Timber Dam Barricade', 'Wood barricades up — hold the river!', true),
  spec('ark-beelzebufo', 'Beelzebufo', 'Beelzebufo', 'green', 'n', 'Swamp Pools', '#16a34a', '#a3e635', 'Narcotic Leaping Frog',
    'Giant devil-toad bounding across waters to stun and yank foes with sticky tranquilizing tongues.',
    'crab-turtle', 'torpor-control', 'hybrid', 'portal', 'Narcotic Tongue Stun', 'One flick of the tongue and lights go out.', true),
  spec('ark-carbonemys', 'Carbonemys', 'Carbonemys', 'white', 'p', 'Island Shores', '#15803d', '#facc15', 'Living Bullet-Sponge Turtle',
    'Armored giant tortoise tucking limbs tight under an ironclad shell to soak attacks, shield allies, and block lanes.',
    'crab-turtle', 'fortress-bastion', 'melee', 'shield', 'Ironclad Shell Stance', 'Try hitting that shell all day long.', true),
  spec('ark-moschops', 'Moschops', 'Moschops', 'white', 'p', 'Beach Bays', '#d97706', '#84cc16', 'Versatile Forager Helper',
    'Stout gentle harvester cheering nearby tames with berry-feast wards and cleansing stun effects.',
    'croc', 'healer-sanctuary', 'melee', 'shield', 'Forager Berry Ward', 'Always brings the best berries to heal the tribe!', true),
  spec('ark-gallimimus', 'Gallimimus', 'Gallimimus', 'white', 'n', 'Open Meadows', '#eab308', '#fef08a', 'Three-Seat Sprint Courier',
    'Swift three-seat runner streaking allies cleanly out of danger and scouting flanks without brawling.',
    'raptor', 'carrier-transport', 'melee', 'dash', 'Plains Express Courier', 'Nothing catches Galli on straight open turf!', true),
  spec('ark-ovis', 'Ovis', 'Ovis', 'white', 'p', 'Highland Meadows', '#f8fafc', '#cbd5e1', 'Highland Fleece Ward',
    'Gentle thick-fleeced alpine sheep warming, cleansing, and sheltering adjacent companions.',
    'mammal-tank', 'healer-sanctuary', 'melee', 'shield', 'Fleece Sanctuary Ward', 'Soft wool shelters allies from the frost.', true),
  spec('ark-phiomia', 'Phiomia', 'Phiomia', 'white', 'p', 'Jungle Trails', '#78350f', '#cbd5e1', 'Trail Brush Pusher',
    'Stocky prehistoric swamp pig nudging intruders cleanly off the trail without killing.',
    'mammal-tank', 'fortress-bastion', 'melee', 'shield', 'Tusk Brush Shove', 'Clear the trail or get bumped aside!', true),

  // =========================================================================
  // OCEAN GIANTS & ABYSSAL PREDATORS (RESERVE)
  // =========================================================================
  spec('ark-basilosaurus', 'Basilosaurus', 'Basilo', 'white', 'r', 'Warm Shallow Seas', '#0284c7', '#e0f2fe', 'Stun-Proof Ocean Sovereign',
    'Thick-blubbered whale laughing off electric eels while cleansing stuns and interposing for threatened allies.',
    'ocean-leviathan', 'fortress-bastion', 'melee', 'shield', 'Insulated Whale Bastion', 'No jellyfish stun ever slows a Basilo!', true),
  spec('ark-plesiosaur', 'Plesiosaur', 'Plesiosaur', 'white', 'r', 'Mid-Depth Ocean', '#0369a1', '#2dd4bf', 'Long-Necked Sea Platform',
    'Swift long-necked sea predator slicing through currents to strike deep threats.',
    'ocean-leviathan', 'apex-jaws', 'melee', 'shockwave', 'Long-Neck Snap Surge', 'Fast ocean cruiser guarding the reefs.', true),
  spec('ark-megalodon', 'Megalodon', 'Megalodon', 'green', 'n', 'Surrounding Oceans', '#475569', '#ef4444', 'Pack Bleed Shark',
    'Giant prehistoric ocean shark circling prey in blood-frenzied pack bleeds.',
    'ocean-leviathan', 'apex-jaws', 'melee', 'shockwave', 'Pack Shark Gore', 'Don’t bleed in the water around the Megalodons.', true),
  spec('ark-leedsichthys', 'Leedsichthys', 'Leedsichthys', 'green', 'r', 'Deep Seas', '#64748b', '#93c5fd', 'Raft-Smashing Leviathan',
    'Colossal plankton-eating whale-fish slamming hulls hard enough to shatter floating fleets.',
    'ocean-leviathan', 'seismic-stomp', 'melee', 'shockwave', 'Hull-Shattering Breach', 'No wooden hull survives that breach!', true),
  spec('ark-dunkleosteus', 'Dunkleosteus', 'Dunkleosteus', 'green', 'r', 'Abyssal Reefs', '#334155', '#fbbf24', 'Armored Stone Crusher',
    'Plated bony-headed abyssal fish crushing solid oil nodes and metal shields like glass.',
    'ocean-leviathan', 'apex-jaws', 'melee', 'shockwave', 'Armored Plate Crunch', 'Built like an iron tank underwater.', true),
  spec('ark-shastasaurus', 'Shastasaurus', 'Shasta', 'white', 'q', 'ASA Submarine Titan', '#0ea5e9', '#fde047', 'Sonar Submarine Titan',
    'Mountainous ASA marine reptile fitted with a Tek submarine saddle launching torpedo strikes.',
    'ocean-leviathan', 'tek-artillery', 'ranged', 'beam', 'Submarine Torpedo & Sonar', 'Torpedo tubes loaded — ping target!', true),
  spec('ark-xiphactinus', 'Xiphactinus', 'Xiphactinus', 'green', 'n', 'ASA Ocean Frenzy', '#b91c1c', '#38bdf8', 'Fang-Fish Pack Tear',
    'Frenzied toothed sea torpedo darting in rapid gouging packs that bleed giants dry.',
    'ocean-leviathan', 'apex-jaws', 'melee', 'dash', 'Fang-Fish Blood Frenzy', 'Deadly school slicing through the depths!', true),
  spec('ark-helicoprion', 'Helicoprion', 'Helicoprion', 'green', 'n', 'ASA Spiral Jaw', '#4338ca', '#2dd4bf', 'Whorl-Saw Shark',
    'Bizarre buzzsaw-jawed ancient shark ripping tough armor cleanly in spiral bites.',
    'ocean-leviathan', 'apex-jaws', 'melee', 'shockwave', 'Buzzsaw Whorl Jaw', 'One spiral bite shreds toughest plating!', true),
  spec('ark-megachelon', 'Megachelon', 'Megachelon', 'white', 'r', 'Gen 1 Ocean Bog', '#0f766e', '#a3e635', 'Living Sea-Island Turtle',
    'Continental floating sea-turtle raising protective oxygen bubbles and barricades across entire formations.',
    'crab-turtle', 'fortress-bastion', 'melee', 'shield', 'Living Reef Sanctuary', 'A mobile reef fortifying the sea lanes.', true),
  spec('ark-archelon', 'Archelon', 'Archelon', 'white', 'p', 'Coastal Lagoon', '#047857', '#6ee7b7', 'Giant Sea Tortoise',
    'Ancient wide-flippered sea turtle shielding companions from toxins and barricading coastal lanes.',
    'crab-turtle', 'fortress-bastion', 'melee', 'shield', 'Lagoon Flipper Guard', 'Calm seas beneath ancient flipper plating.', true),
  spec('ark-liopleurodon', 'Liopleurodon', 'Liopleurodon', 'white', 'b', 'Mystic Deep', '#c084fc', '#38bdf8', 'Shimmering Luck Leviathan',
    'Mystical rainbow-sparkling ocean blessing radiating luck wards and purifying stuns across allies.',
    'ocean-leviathan', 'healer-sanctuary', 'hybrid', 'portal', 'Shimmering Fortune Blessing', 'A mystical sparkle turns the tide!', true),
  spec('ark-electrophorus', 'Electrophorus', 'Eel', 'green', 'p', 'Dark Trenches', '#38bdf8', '#c084fc', 'Shocking Ocean Eel',
    'Glowing subterranean ocean eel firing paralyzing electric tethers that stun and lock attackers.',
    'serpent', 'torpor-control', 'ranged', 'lightning', 'High-Voltage Paralysis', 'Zapped motionless beneath dark surf!', true),
  spec('ark-ichthyosaurus', 'Ichthyosaurus', 'Ichthy', 'white', 'n', 'Coastal Surf', '#38bdf8', '#e0f2fe', 'Friendly Rescue Dolphin',
    'Curious swift ocean dolphin escorting swimmers and ferrying allies cleanly out of reef traps.',
    'ocean-leviathan', 'carrier-transport', 'melee', 'dash', 'Friendly Surf Rescue', 'Too nimble in open water to pin down!', true),
  spec('ark-manta', 'Manta', 'Manta', 'white', 'n', 'Shallow Reefs', '#0284c7', '#94a3b8', 'Razor-Tail Glider',
    'Blistering-fast ray leaping high above surf waves to slice exposed targets.',
    'ocean-leviathan', 'stealth-pounce', 'melee', 'dash', 'Surf Breach Leap', 'Skim the reef, soar over the wave crest!', true),
  spec('ark-anglerfish', 'Anglerfish', 'Angler', 'green', 'p', 'Abyssal Floor', '#4ade80', '#1e293b', 'Bioluminescent Lure Hunter',
    'Deep-trench ambush fish dangling a glowing bait lantern before jaws slam shut.',
    'ocean-leviathan', 'stealth-pounce', 'melee', 'void', 'Abyssal Lantern Lure', 'Follow the pretty glow into open jaws.', true),
];

export const ARK_ROSTER: Record<string, CharacterDef> = Object.fromEntries(
  ARK_SPECS.map((s) => [
    s.id,
    {
      id: s.id,
      name: s.name,
      shortName: s.shortName,
      side: s.side,
      defaultRole: s.role,
      faction: s.faction,
      accent: s.accent,
      accentSecondary: s.accent2,
      epithet: s.epithet,
      lore: s.lore,
      isReserve: s.reserve,
    },
  ])
);

export const ARK_META: Record<string, ArkMeta> = Object.fromEntries(
  ARK_SPECS.map((s) => [
    s.id,
    {
      anatomy: s.anatomy,
      archetype: s.archetype,
      range: s.range,
      vfxKind: s.vfxKind,
      bannerSubtitle: s.sub,
      quote: s.quote,
    },
  ])
);

// 16 starting slots for White + 16 starting slots for Green — ALL remaining 100+ creatures sit in Reserve!
export const ARK_WHITE_BACK_RANK: string[] = [
  'ark-phoenix',
  'ark-shadowmane',
  'ark-lightning-wyvern',
  'ark-giganotosaurus',
  'ark-yutyrannus',
  'ark-snow-owl',
  'ark-rock-drake',
  'ark-mosasaurus',
];

export const ARK_WHITE_PAWNS: string[] = [
  'ark-rex',
  'ark-spinosaurus',
  'ark-therizinosaurus',
  'ark-rhyniognatha',
  'ark-fire-wyvern',
  'ark-ice-wyvern',
  'ark-griffin',
  'ark-magmasaur',
];

export const ARK_GREEN_BACK_RANK: string[] = [
  'ark-broodmother',
  'ark-reaper',
  'ark-manticore',
  'ark-dragon',
  'ark-king-titan',
  'ark-overseer',
  'ark-voidwyrm',
  'ark-rockwell',
];

export const ARK_GREEN_PAWNS: string[] = [
  'ark-carcharodontosaurus',
  'ark-poison-wyvern',
  'ark-deathworm',
  'ark-basilisk',
  'ark-velonasaur',
  'ark-tusoteuthis',
  'ark-karkinos',
  'ark-bloodstalker',
];

const ARK_ACTIVE_SET = new Set([
  ...ARK_WHITE_BACK_RANK,
  ...ARK_WHITE_PAWNS,
  ...ARK_GREEN_BACK_RANK,
  ...ARK_GREEN_PAWNS,
]);

export const ARK_RESERVE_IDS: string[] = ARK_SPECS.map((s) => s.id).filter(
  (id) => !ARK_ACTIVE_SET.has(id)
);

export const ARK_WHITE_HERO_IDS: string[] = [
  ...ARK_WHITE_BACK_RANK,
  ...ARK_WHITE_PAWNS,
  ...ARK_RESERVE_IDS,
];

export const ARK_GREEN_UNIQUE_IDS: string[] = [
  ...ARK_GREEN_BACK_RANK,
  ...ARK_GREEN_PAWNS,
];

export const ARK_PROMOTION_CHOICES: Record<Side, { type: PieceType; characterId: string }[]> = {
  white: [
    { type: 'q', characterId: 'ark-giganotosaurus' },
    { type: 'q', characterId: 'ark-titanosaur' },
    { type: 'r', characterId: 'ark-phoenix' },
    { type: 'r', characterId: 'ark-mosasaurus' },
    { type: 'b', characterId: 'ark-lightning-wyvern' },
    { type: 'n', characterId: 'ark-shadowmane' },
  ],
  green: [
    { type: 'q', characterId: 'ark-dragon' },
    { type: 'q', characterId: 'ark-rockwell-prime' },
    { type: 'r', characterId: 'ark-broodmother' },
    { type: 'r', characterId: 'ark-megapithecus' },
    { type: 'b', characterId: 'ark-overseer' },
    { type: 'n', characterId: 'ark-reaper' },
  ],
};

export const ARK_ABILITIES: Record<string, AbilityDef> = Object.fromEntries(
  ARK_SPECS.map((s) => {
    const isSupportRole =
      s.archetype === 'healer-sanctuary' ||
      s.archetype === 'carrier-transport' ||
      s.archetype === 'fortress-bastion' ||
      s.archetype === 'torpor-control';
    const desc =
      s.archetype === 'healer-sanctuary'
        ? `${s.shortName} channels non-lethal ${s.sub} support—cleansing, shielding, reviving, or rescue-swapping allies.`
        : s.archetype === 'carrier-transport'
        ? `${s.shortName} runs ${s.sub} tactical mobility—airlifting, relay-swapping, and shielding teammates.`
        : s.archetype === 'fortress-bastion'
        ? `${s.shortName} anchors ${s.sub} defense—deploying Force Fields, bodyguard swaps, and non-lethal shoves.`
        : s.archetype === 'torpor-control'
        ? `${s.shortName} applies non-lethal ${s.sub}—stripping shields and locking or freezing enemies.`
        : `${s.shortName} unleashes ${s.sub} adapted to its piece role (King, Queen, Rook, Bishop, Knight, or Pawn).`;

    return [
      s.id,
      {
        characterId: s.id,
        name: s.sub,
        shortDesc: desc,
        kind:
          s.role === 'r'
            ? 'instant'
            : s.role === 'q' && s.archetype === 'carrier-transport'
            ? 'two-step'
            : isSupportRole && s.role === 'q'
            ? 'single-target'
            : 'single-target',
      },
    ];
  })
);

export const ARK_ABILITY_VFX: Record<string, AbilityVfxProfile> = Object.fromEntries(
  ARK_SPECS.map((s) => [
    s.id,
    {
      kind: s.vfxKind,
      primary: s.accent,
      secondary: s.accent2,
      glow: s.accent,
      shake:
        s.archetype !== 'frost-breath' &&
        s.archetype !== 'venom-acid' &&
        s.archetype !== 'pack-roar' &&
        s.archetype !== 'healer-sanctuary' &&
        s.archetype !== 'carrier-transport' &&
        s.archetype !== 'fortress-bastion' &&
        s.archetype !== 'torpor-control',
      bannerSubtitle: `${s.sub} · ${s.epithet}`,
      durationMs: s.archetype === 'titan-meteor' ? 2400 : 2150,
    },
  ])
);

export const ARK_QUOTES: Record<string, string> = Object.fromEntries(
  ARK_SPECS.map((s) => [s.id, s.quote])
);
