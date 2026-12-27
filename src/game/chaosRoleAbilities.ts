import { AbilityDef, PieceType } from './chessTypes';

function kit(
  characterId: string,
  k: [string, string],
  q: [string, string],
  r: [string, string],
  b: [string, string],
  n: [string, string],
  p: [string, string]
): Record<PieceType, AbilityDef> {
  return {
    k: { characterId, name: k[0], shortDesc: k[1], kind: 'single-target' },
    q: { characterId, name: q[0], shortDesc: q[1], kind: 'single-target' },
    r: { characterId, name: r[0], shortDesc: r[1], kind: 'instant' },
    b: { characterId, name: b[0], shortDesc: b[1], kind: 'single-target' },
    n: { characterId, name: n[0], shortDesc: n[1], kind: 'single-target' },
    p: { characterId, name: p[0], shortDesc: p[1], kind: 'single-target' },
  };
}

/**
 * Movie, game, and show-accurate Chaos Chess ability kits for all 39 characters.
 * Overpowered-yet-almost-balanced: Kings stay immune to direct ability assassinations,
 * while each archetype unleashes real signature effects (shield pierce, Chaos Control freeze,
 * Force Choke paralysis, shockwave knockback, genetic ability lock, elemental bursts, sling curve).
 */
export const CHAOS_ROLE_ABILITIES: Record<string, Record<PieceType, AbilityDef>> = {
  // ===== SPEEDSTERS =====
  'chaos-sonic': kit(
    'chaos-sonic',
    ['Super-Ring Sanctuary', 'Golden Chaos Rings protect Sonic and all adjacent allies from capture for 1 turn.'],
    ['Super Sonic Boost', 'Blazes up to 4 squares in any direction at supersonic speed, shattering target and freezing 1 adjacent foe (Ends turn).'],
    ['Homing Guard Aura', 'Gains 1-turn capture immunity and locks abilities of enemies within 2 squares.'],
    ['Sonic Wind Cyclone', 'Launches spinning cyan air slashes diagonally up to 3 squares, freezing adjacent foes (Ends turn).'],
    ['Spin Dash Homing Attack', 'Curled cyan meteor leaps over blockers in an L-shape to smash a foe (even shielded) and stun nearby threats (Ends turn).'],
    ['Boost Vanguard Rush', 'Strikes an adjacent enemy pawn 1 square ahead, shoving it 2 tiles back AND freezing it.']
  ),
  'chaos-shadow': kit(
    'chaos-shadow',
    ['Chaos Emerald Sanctuary', 'Emerald energy halts threats around Shadow, shielding self and adjacent allies for 1 turn.'],
    ['Chaos Blast Cataclysm', 'Detonates crimson energy up to 4 squares in any direction, felling target and freezing adjacent foes (Ends turn).'],
    ['CHAOS CONTROL: Time Stop', 'Locks inhibitor rings for 1-turn immunity and FREEZES enemy abilities within 2 squares!'],
    ['Chaos Spear Barrage', 'Hurls piercing crimson Chaos Spears diagonally up to 3 squares, breaking shields and freezing nearby foes (Ends turn).'],
    ['Chaos Control Warp', 'Teleports through stopped time in an L-shape past defenders to execute a foe and freeze its neighbor (Ends turn).'],
    ['Chaos Snap Ambush', 'Warps up to 2 squares ahead, pushing frontline pawns 2 tiles back AND freezing them in place.']
  ),
  'chaos-neo-metal-sonic': kit(
    'chaos-neo-metal-sonic',
    ['Overlord Shield Matrix', 'Copied bio-data armor shields Neo Metal and adjacent allies for 1 turn.'],
    ['Metal Overlord Laser', 'Fires a piercing plasma beam up to 6 squares in any direction—SHATTERS SHIELDS and vaporizes a foe (Ends turn).'],
    ['Black Shield Protocol', 'Gains 1-turn capture immunity and emits a shock pulse shoving adjacent enemies back.'],
    ['Bio-Data Copy Slash', 'Slices diagonally up to 4 squares straight through shields (Ends turn).'],
    ['V. Maximum Overdrive', 'Blasts in an L-shaped lightning streak over blockers, smashing through shields (Ends turn).'],
    ['Data Lock Surge', 'Surges straight ahead, pushing enemy pawns 2 tiles back and freezing them briefly.']
  ),

  // ===== KAIJU / MONSTERVERSE =====
  'chaos-godzilla': kit(
    'chaos-godzilla',
    ['Alpha Titan Domain', 'Glowing blue dorsal spines shield Godzilla and adjacent allies for 1 turn.'],
    ['Spiral Atomic Breath', 'Fires a colossal thermonuclear beam up to 6 squares in any direction—SHATTERS SHIELDS and erases a foe (Ends turn).'],
    ['Thermonuclear Pulse', 'Grants 1-turn capture immunity and blasts ALL adjacent enemies 1 tile outward!'],
    ['Dorsal Atomic Sweep', 'Sweeps blinding blue plasma diagonally up to 4 squares, piercing shields (Ends turn).'],
    ['Kaiju Body Slam', 'Lunges in an L-shape over blockers with devastating force, piercing shields (Ends turn).'],
    ['Radiation Shockwave', 'Expels blue radiation straight ahead, shoving enemy pawns 2 tiles back.']
  ),
  'chaos-king-ghidorah': kit(
    'chaos-king-ghidorah',
    ['Category-6 Storm Ward', 'Golden hurricane clouds protect Ghidorah and adjacent allies for 1 turn.'],
    ['Triple Gravity Beams', 'Unleashes three golden lightning rays up to 6 squares in any direction—SHATTERS SHIELDS (Ends turn).'],
    ['Bio-Electric Gale', 'Grants 1-turn immunity and pushes ALL adjacent enemies back with golden storm winds!'],
    ['Gravity Lightning Arc', 'Rakes jagged golden beams diagonally up to 4 squares, ignoring shields (Ends turn).'],
    ['Three-Headed Dive', 'Swoops in an L-shape from the storm clouds to execute even shielded targets (Ends turn).'],
    ['Alpha Storm Surge', 'Drives golden lightning ahead, knocking frontline pawns 2 tiles back.']
  ),
  'chaos-destoroyah': kit(
    'chaos-destoroyah',
    ['Micro-Oxygen Haze', 'Suffocating crimson mist guards Destoroyah and adjacent allies for 1 turn.'],
    ['Variable Slicer Horn', 'Extends a blinding magenta plasma horn up to 6 squares—SHATTERS SHIELDS and bisects a foe (Ends turn).'],
    ['Aggregate Carapace', 'Hardens crimson demonic armor for 1-turn immunity and blows adjacent foes back!'],
    ['Oxygen Destroyer Ray', 'Fires a piercing magenta laser diagonally up to 4 squares through shields (Ends turn).'],
    ['Winged Devil Drop', 'Vaults over blockers in an L-shape to slice through any shielded defender (Ends turn).'],
    ['Juvenile Swarm Rush', 'Floods forward with crustacean spawns shoving enemy pawns 2 tiles back.']
  ),
  'chaos-spacegodzilla': kit(
    'chaos-spacegodzilla',
    ['Crystal Fortress Aura', 'Floating purple corona spires shield SpaceGodzilla and adjacent allies for 1 turn.'],
    ['Corona Beam Barrage', 'Fires a cosmic zigzagging ray up to 6 squares in any direction—SHATTERS SHIELDS (Ends turn).'],
    ['Gravity Crystal Pulse', 'Gains 1-turn immunity inside floating crystals and pushes adjacent foes back!'],
    ['Prism Shard Lance', 'Launches telekinetic crystal spears diagonally up to 4 squares through shields (Ends turn).'],
    ['Telekinetic Meteor Leap', 'Hurls self in an L-shape over blockers to shatter shielded targets (Ends turn).'],
    ['Photon Pulse Advance', 'Blasts purple gravity waves ahead to push enemy pawns 2 tiles back.']
  ),

  // ===== GOD OF WAR =====
  'chaos-kratos-gow3': kit(
    'chaos-kratos-gow3',
    ['Golden Fleece Ward', 'Deflects incoming wrath to shield Kratos and all adjacent allies for 1 turn.'],
    ['Blade of Olympus Cleave', 'Close-range divine cleave on an adjacent enemy (1 square), felling target AND blasting neighbors outward (Ends turn).'],
    ['Spartan Rage Eruption', 'Grants 1-turn immunity and violently knocks ALL adjacent enemies 1 tile away!'],
    ['Blades of Exile Cleave', 'Close-range flaming twin-blade slash diagonally on an adjacent foe (1 square), shoving neighbors (Ends turn).'],
    ['Icarus Wings Ambush', 'Soars over blockers in an L-shape to slam directly onto a target and stun an adjacent foe (Ends turn).'],
    ['Nemean Cestus Charge', 'Close-range gauntlet smash (1 square ahead), blasting pawns 2 tiles back and staggering them!']
  ),
  'chaos-kratos-ragnarok': kit(
    'chaos-kratos-ragnarok',
    ['Guardian Shield Wall', 'Raises the gilded shield to guard Kratos and adjacent allies for 1 turn.'],
    ['Draupnir Spear Tempest', 'Throws & detonates Draupnir wind spears up to 3 squares—fells target AND blasts adjacent foes outward (Ends turn).'],
    ['Valor of Ragnarok', 'Grants 1-turn immunity and knocks adjacent enemies back with a shockwave parry!'],
    ['Leviathan Frost Throw', 'Hurls the icy Leviathan Axe diagonally up to 2 squares (or cleaves at 1 square), shattering a foe and blasting nearby tiles (Ends turn).'],
    ['Blades of Chaos Grapple', 'Pulls himself in an L-shape over blockers to smash target and stun its neighbor (Ends turn).'],
    ['Spartan Shield Push', 'Close-range shield bash (1 square ahead), forcing enemy pawns 2 tiles back and staggering them!']
  ),

  // ===== COMICS & SCI-FI =====
  'chaos-spawn': kit(
    'chaos-spawn',
    ['Shroud of Hell Ward', 'Living crimson cape shields Spawn and adjacent allies for 1 turn.'],
    ['Necroplasm Hellblast', 'Erupts green hellfire up to 4 squares—fells target AND paralyzes an adjacent foe with living chains (Ends turn).'],
    ['Living Chain Citadel', 'Gains 1-turn immunity and FREEZES all adjacent enemy non-Kings in iron chains!'],
    ['Razor Chain Execution', 'Lashes hell-chains diagonally up to 3 squares, piercing shields and freezing a neighbor (Ends turn).'],
    ['Shadow Cape Blink', 'Melts into darkness in an L-shape, executing even shielded targets (Ends turn).'],
    ['Symbiote Hell Surge', 'Sends green chains up to 2 squares ahead to shove pawns 2 tiles back AND lock their abilities!']
  ),
  'chaos-the-qu': kit(
    'chaos-the-qu',
    ['Hive-Mind Stasis', 'Golden nanotech stasis shields The Qu and adjacent allies for 1 turn.'],
    ['Genetic Rewrite Beam', 'Rewrites enemy matter up to 6 squares—erases target AND LOCKS abilities of all enemies adjacent to impact (Ends turn).'],
    ['Nanotech Carapace', 'Reconfigures armor for 1-turn immunity and shields 1 adjacent ally!'],
    ['Molecular Lance', 'Fires a remodeling beam diagonally up to 4 squares, locking nearby enemy abilities (Ends turn).'],
    ['Colonial Swarm Leap', 'Swoops in an L-shape over blockers, breaking shields and freezing an adjacent foe (Ends turn).'],
    ['Mutation Shockwave', 'Pushes up to 3 squares ahead, shoving pawns 2 tiles back AND locking their abilities for 1 turn!']
  ),
  'chaos-homelander': kit(
    'chaos-homelander',
    ['Patriot Barrier Aura', 'Hovers defiantly above allies, shielding self and adjacent pieces for 1 turn.'],
    ['Twin Heat Vision Sweep', 'Slices scorching crimson laser beams up to 6 squares—SHATTERS SHIELDS and cuts down a foe (Ends turn).'],
    ['Invulnerable Hover', 'Grants 1-turn capture immunity and pushes adjacent enemies back with a sonic clap!'],
    ['Laser Glance Diagonal', 'Cuts diagonally up to 4 squares with razor crimson beams straight through shields (Ends turn).'],
    ['Supersonic Drop Strike', 'Plummets in an L-shape over blockers to shatter shielded targets (Ends turn).'],
    ['Sonic Clap Advance', 'Thunders forward up to 3 squares pushing enemy pawns 2 tiles back.']
  ),
  'chaos-omni-man': kit(
    'chaos-omni-man',
    ['Viltrumite Guard Stance', 'Commands the field shielding Omni-Man and adjacent allies for 1 turn.'],
    ['Viltrumite Guillotine', 'Close-range brutal hand-chop on an adjacent foe (1 square)—fells target AND blasts adjacent foes outward (Ends turn).'],
    ['Viltrumite Shockwave', 'Gains 1-turn immunity and hurls ALL adjacent enemies 1 tile away!'],
    ['Supersonic Knife-Hand', 'Close-range diagonal strike (1 square), obliterating target and knocking neighbors back (Ends turn).'],
    ['Stratosphere Dive', 'Rockets in a supersonic L-shape over blockers, slamming target on impact and stunning an adjacent foe (Ends turn).'],
    ['Sonic Boom Charge', 'Close-range heavy strike (1 square ahead) knocking enemy pawns 2 tiles back and staggering them!']
  ),

  // ===== JURASSIC APEX =====
  'chaos-rexy': kit(
    'chaos-rexy',
    ['Nublar Queen’s Roar', 'Thunderous roar protects Rexy and adjacent allies for 1 turn.'],
    ['Apex Crusher Bite', 'Close-range bone-crushing bite on an adjacent enemy (1 square)—SHATTERS SHIELDS and blasts a neighbor back (Ends turn).'],
    ['Battle-Scarred Hide', 'Grants 1-turn capture immunity and roars adjacent enemies 1 tile back!'],
    ['Tyrant Jaws Diagonal', 'Close-range diagonal snap (1 square) straight through shields (Ends turn).'],
    ['Paddock Ambush Leap', 'Crashes over barriers in an L-shape to clamp even shielded targets (Ends turn).'],
    ['Stampede Advance', 'Close-range lunging bite (1 square ahead) shoving enemy pawns 2 tiles back.']
  ),
  'chaos-spinosaurus': kit(
    'chaos-spinosaurus',
    ['River King Domain', 'Towers defensively shielding self and adjacent allies for 1 turn.'],
    ['Neck-Snap Clamp', 'Close-range jaw clamp on an adjacent enemy (1 square)—SHATTERS SHIELDS and forces a neighbor away (Ends turn).'],
    ['Sailback Fortitude', 'Grants 1-turn capture immunity and roars adjacent enemies 1 tile back!'],
    ['Claw Swipe Diagonal', 'Close-range hooked claw slash on an adjacent diagonal foe (1 square) through shields (Ends turn).'],
    ['Amphibious Lunge', 'Vaults in an L-shape over blockers to ambush even shielded targets (Ends turn).'],
    ['Current Charge Push', 'Close-range shove (1 square ahead) driving enemy pawns 2 tiles back.']
  ),
  'chaos-indominus-rex': kit(
    'chaos-indominus-rex',
    ['Thermal Camouflage Veil', 'Drops body temperature to shield self and adjacent allies for 1 turn.'],
    ['Hybrid Rampage Strike', 'Bursts out of camouflage on an adjacent foe (1 square), eliminating target and freezing an adjacent threat (Ends turn).'],
    ['Cuttlefish Cloak', 'Blends invisibly for 1-turn immunity and locks nearby enemy abilities within 2 squares!'],
    ['Sickle Claw Diagonal', 'Close-range diagonal stealth claw strike (1 square), freezing nearby threats (Ends turn).'],
    ['Raptor-Mind Pounce', 'Leaps cleanly over blockers in an L-shape, breaking shields and freezing a neighbor (Ends turn).'],
    ['Enclosure Break Push', 'Close-range smash (1 square ahead) knocking pawns 2 tiles back AND freezing them!']
  ),
  'chaos-indoraptor': kit(
    'chaos-indoraptor',
    ['Blackout Shadow Ward', 'Shrouds self and adjacent allies in night darkness for 1 turn.'],
    ['Laser-Lock Execution', 'Close-range precision maul on an adjacent foe (1 square), eliminating it and freezing a neighbor (Ends turn).'],
    ['Echolocation Reflex', 'Grants 1-turn immunity and locks nearby enemy abilities within 2 squares!'],
    ['Venom Talon Diagonal', 'Close-range diagonal claw slash (1 square) from the shadows, freezing a neighbor (Ends turn).'],
    ['Rooftop Pounce Ambush', 'Vaults silently over pieces in an L-shape, breaking shields and freezing a neighbor (Ends turn).'],
    ['Silent Stalk Push', 'Close-range lunge (1 square ahead) driving pawns 2 tiles back AND freezing them!']
  ),
  'chaos-giganotosaurus': kit(
    'chaos-giganotosaurus',
    ['Dominion Alpha Roar', 'Intimidates attackers shielding self and adjacent allies for 1 turn.'],
    ['Serrated Tyrant Bite', 'Close-range jaw tear on an adjacent enemy (1 square)—SHATTERS SHIELDS and knocks a neighbor away (Ends turn).'],
    ['Armored Spine Guard', 'Grants 1-turn immunity and roars adjacent enemies 1 tile back!'],
    ['Heavy Jaw Diagonal', 'Close-range diagonal bite (1 square) straight through shields (Ends turn).'],
    ['Giga Charge Leap', 'Hurls colossal bulk in an L-shape over blockers through shields (Ends turn).'],
    ['Valley Tyrant Push', 'Close-range headbutt (1 square ahead) knocking enemy pawns 2 tiles back.']
  ),
  'chaos-d-rex': kit(
    'chaos-d-rex',
    ['Mutant Abyssal Roar', 'Draws terror toward itself, shielding adjacent allies for 1 turn.'],
    ['Six-Limbed Rampage', 'Close-range colossal slam on an adjacent foe (1 square)—fells target AND blasts ALL adjacent enemies outward (Ends turn).'],
    ['Distorted Gorilla Guard', 'Plants massive extra forelimbs for 1-turn immunity and hurls adjacent foes back!'],
    ['Polymelia Swipe', 'Close-range diagonal smash with extra clawed limbs (1 square), knocking neighbors away (Ends turn).'],
    ['Nocturnal Grapple Leap', 'Bounds quadrupedally in an L-shape, crushing target and stunning a neighbor (Ends turn).'],
    ['Saint-Hubert Charge', 'Close-range battering blow (1 square ahead) scattering pawns 2 tiles back and staggering them!']
  ),

  // ===== KAIJU / NORSE / STAR WARS REPLACEMENTS =====
  'chaos-mothra': kit(
    'chaos-mothra',
    ['God Ray Sanctuary', 'Radiant silk light shields Mothra and adjacent allies from capture for 1 turn.'],
    ['Solar Wing Supernova', 'Flies up to 5 squares—eliminates target AND shields all allies adjacent to Mothra (Ends turn).'],
    ['Bioluminescent Cocoon', 'Wraps in golden silk for 1-turn immunity AND shields adjacent allies!'],
    ['God-Ray Diagonal Sweep', 'Sweeps blinding beams diagonally up to 4 squares while shielding allies (Ends turn).'],
    ['Queen of the Monsters Vault', 'Soars in an L-shape over blockers to shatter a foe (Ends turn).'],
    ['Scale Mist Vanguard', 'Scatters glowing scales forward, shoving pawns 2 tiles back and fortifying self!']
  ),
  'chaos-kong': kit(
    'chaos-kong',
    ['Hollow Earth Alpha Guard', 'Raises the Dorsal Battle Axe to shield Kong and adjacent allies for 1 turn.'],
    ['Charged Axe Guillotine', 'Close-range colossal axe cleave (1 sq)—SHATTERS SHIELDS and blasts a neighbor outward (Ends turn).'],
    ['Monarch Stance', 'Plants iron fists for 1-turn immunity and knocks adjacent enemies 1 tile back!'],
    ['Apex Axe Diagonal', 'Close-range diagonal battle-axe slam (1 square) straight through shields (Ends turn).'],
    ['Skar-Breaker Leap', 'Vaults in an L-shape over pieces to crush even shielded foes (Ends turn).'],
    ['Hollow Earth Smash', 'Close-range chest-beating charge (1 square ahead) driving enemy pawns 2 tiles back.']
  ),
  'chaos-mechagodzilla': kit(
    'chaos-mechagodzilla',
    ['Apex Reactor Shield', 'Projects red cyber-plating around self and adjacent allies for 1 turn.'],
    ['Proton Scream Laser', 'Fires a blistering crimson beam up to 6 squares—SHATTERS SHIELDS and erases a foe (Ends turn).'],
    ['Titanium Jet Thrusters', 'Gains 1-turn immunity and blasts adjacent foes back with thruster exhaust!'],
    ['Shoulder Missile Diagonal', 'Rakes crimson laser fire diagonally up to 4 squares straight through shields (Ends turn).'],
    ['Rocket Punch L-Strike', 'Boosters launch an L-shape slam straight through shielded defenders (Ends turn).'],
    ['Tail Drill Surge', 'Charges ahead pushing enemy pawns 2 tiles back with relentless piston force.']
  ),
  'chaos-odin-gow': kit(
    'chaos-odin-gow',
    ['Raven All-Father Ward', 'Huginn and Muninn veil Odin and adjacent allies in Bifrost wards for 1 turn.'],
    ['Gungnir Bifrost Barrage', 'Rains spectral spears and Bifrost ruin up to 4 squares—erases target AND blasts neighbors (Ends turn).'],
    ['Asgardian Sorcery Shield', 'Casts runic barriers for 1-turn immunity and pushes adjacent enemies 1 tile away!'],
    ['Seidr Curse Diagonal', 'Slices runic curses diagonally up to 3 squares, freezing nearby threats (Ends turn).'],
    ['Raven Blink Leap', 'Dissolves into dark ravens in an L-shape over blockers to strike and stun (Ends turn).'],
    ['All-Father Rune Push', 'Channels violet sorcery ahead to blast frontline pawns 2 tiles back!']
  ),
  'chaos-thor-gow': kit(
    'chaos-thor-gow',
    ['Aesir Thunder Ward', 'Crackling frozen lightning guards Thor and adjacent allies for 1 turn.'],
    ['Mjölnir Thunderclap', 'Hurls Mjölnir up to 5 squares—SHATTERS SHIELDS and vaporizes a foe (Ends turn).'],
    ['Blood-Drunk Aesir Guard', 'Grants 1-turn immunity and knocks adjacent enemies back with thunder!'],
    ['Frozen Lightning Diagonal', 'Arcs jagged blue lightning diagonally up to 4 squares through shields (Ends turn).'],
    ['Mjölnir Flight L-Drop', 'Flies clutching Mjölnir in an L-shape straight through shielded defenders (Ends turn).'],
    ['Thunder Hammer Advance', 'Slams forward driving enemy pawns 2 tiles back in shockwaves.']
  ),
  'chaos-luke-skywalker': kit(
    'chaos-luke-skywalker',
    ['Jedi Master Sanctuary', 'Emerald saber discipline shields Luke and adjacent allies for 1 turn.'],
    ['Force Repulse & Saber', 'Close emerald Saber strike (1 sq) or Force Wave up to 3 squares, felling target and freezing a neighbor (Ends turn).'],
    ['Force Projection Serenity', 'Grants 1-turn immunity and locks enemy abilities within 2 squares!'],
    ['Emerald Saber Diagonal', 'Close-range green Lightsaber diagonal cut (1 square), piercing shields (Ends turn).'],
    ['Dagobah Vault Leap', 'Flips effortlessly in an L-shape past blockers through shields (Ends turn).'],
    ['Grand Master Force Push', 'Close-range Force Repel (1 square ahead) shoving pawns 2 tiles back AND freezing them!']
  ),
  'chaos-ahsoka': kit(
    'chaos-ahsoka',
    ['Fulcrum Guard Stance', 'Spins dual white sabers protecting Ahsoka and adjacent allies for 1 turn.'],
    ['Twin White Saber Cyclone', 'Close dual-saber whirl (1 sq) or Force Leap Strike up to 3 squares, felling target and freezing a neighbor (Ends turn).'],
    ['Togruta Reflex Bastion', 'Grants 1-turn immunity and FREEZES adjacent enemies!'],
    ['Reverse-Grip Diagonal', 'Close-range twin white Lightsaber diagonal slash (1 square) through shields (Ends turn).'],
    ['Fulcrum Acrobat Leap', 'Bounds cleanly over pieces in an L-shape straight through shields (Ends turn).'],
    ['Dual Saber Vanguard', 'Close-range strike (1 square ahead) driving pawns 2 tiles back AND locking abilities!']
  ),
  'chaos-kylo-ren': kit(
    'chaos-kylo-ren',
    ['Knights of Ren Ward', 'Dark Force pressure protects Kylo and adjacent allies for 1 turn.'],
    ['Force Stasis & Crossguard', 'Close crimson crossguard slash (1 sq) or Force Stasis crush up to 3 squares—erases target AND freezes a neighbor (Ends turn).'],
    ['Volatile Dark Stasis', 'Grants 1-turn immunity and FREEZES all adjacent enemy non-Kings!'],
    ['Crossguard Slash Diagonal', 'Close-range unstable crimson Lightsaber cut (1 square) through shields (Ends turn).'],
    ['Ren Shadow Lunge', 'Leaps fiercely over blockers in an L-shape through shields (Ends turn).'],
    ['Force Freeze Surge', 'Close-range Force Stasis shove (1 square ahead) knocking pawns 2 tiles back AND freezing them!']
  ),

  // ===== MYTH / DEATH =====
  'chaos-grim-reaper': kit(
    'chaos-grim-reaper',
    ['Shroud of Souls Ward', 'Hides self and adjacent allies in phantom fog for 1 turn.'],
    ['Final Harvest Scythe', 'Close-range reaper scythe harvest on an adjacent target (1 square)—eliminates it AND freezes a neighbor in dread (Ends turn).'],
    ['Spectral Intangibility', 'Turns ghostly white for 1-turn immunity and FREEZES adjacent enemies!'],
    ['Soul Cleave Diagonal', 'Close-range diagonal scythe cleave (1 square) through shields, chilling nearby foes (Ends turn).'],
    ['Graveyard Blink Leap', 'Vanishes in smoke leaping in an L-shape straight through shields (Ends turn).'],
    ['Dread Wave Push', 'Close-range touch of dread (1 square ahead), driving pawns 2 tiles back AND locking their abilities!']
  ),
  'chaos-hydra': kit(
    'chaos-hydra',
    ['Multi-Headed Coil', 'Coils serpentine necks around self and adjacent allies for 1 turn.'],
    ['Three-Headed Devour', 'Close-range venomous strike on an adjacent foe (1 square)—erases target AND LOCKS abilities of nearby enemies (Ends turn).'],
    ['Regenerating Scales', 'Grants 1-turn immunity AND shields 1 adjacent ally!'],
    ['Venom Fang Diagonal', 'Close-range diagonal fang snap (1 square), locking nearby abilities (Ends turn).'],
    ['Serpent Coil Leap', 'Unfurls in an L-shape over blockers, breaking shields and freezing a neighbor (Ends turn).'],
    ['Swamp Stampede Push', 'Close-range venomous lunge (1 square ahead) shoving pawns 2 tiles back AND locking their abilities!']
  ),

  // ===== ANGRY BIRDS SPACE =====
  'chaos-red-space': kit(
    'chaos-red-space',
    ['Sling-Scope Guard', 'Plots perfect defensive orbits shielding self and adjacent allies for 1 turn.'],
    ['Sling-Scope Curve Shot', 'Curves around 1 blocking piece up to 6 squares in any direction to snipe a foe (Ends turn).'],
    ['Gravity Shield Orbit', 'Locks into zero-G orbit for 1-turn immunity and knocks adjacent foes back!'],
    ['Orbital Curve Diagonal', 'Curves diagonally up to 4 squares bypassing 1 blocker (Ends turn).'],
    ['Slingshot Vault Leap', 'Flings in an L-shape over blockers, shattering shields cleanly (Ends turn).'],
    ['Sonic Battle Cry', 'Fires a shock-arc up to 3 squares ahead knocking pawns 2 tiles back AND freezing them!']
  ),
  'chaos-chuck-space': kit(
    'chaos-chuck-space',
    ['Lazer Visor Ward', 'Marks threats early protecting Chuck and adjacent allies for 1 turn.'],
    ['Lightspeed Lazer Strike', 'Zips at lightspeed up to 6 squares—SHATTERS SHIELDS and cuts through target (Ends turn).'],
    ['Hyper-Velocity Blur', 'Grants 1-turn capture immunity and blasts adjacent foes back!'],
    ['Crosshair Diagonal Zip', 'Slices diagonally up to 4 squares straight through shields (Ends turn).'],
    ['Warp-Speed L-Dash', 'Locks crosshairs in an L-shape straight through shielded defenders (Ends turn).'],
    ['Photon Streak Push', 'Flashes up to 3 squares forward shoving enemy pawns 2 tiles back.']
  ),
  'chaos-bomb-space': kit(
    'chaos-bomb-space',
    ['Zero-G Containment Ward', 'Shields self and adjacent allies inside a shock-ring for 1 turn.'],
    ['Supernova Detonation', 'Launches a fusion blast up to 6 squares—erases target AND blasts ALL adjacent enemies outward (Ends turn).'],
    ['Armored Fuse Blast', 'Grants 1-turn immunity and hurls ALL adjacent enemies 1 tile away!'],
    ['Blast Wave Diagonal', 'Sends shock-waves diagonally up to 4 squares knocking neighbors outward (Ends turn).'],
    ['Meteor Fuse Leap', 'Rockets in an L-shape over blockers, detonating target and stunning a neighbor (Ends turn).'],
    ['Heat Shockwave Push', 'Blasts straight ahead up to 3 squares pushing pawns 2 tiles back and staggering them!']
  ),

  // ===== STAR WARS =====
  'chaos-anakin': kit(
    'chaos-anakin',
    ['Chosen One Guard', 'Deflects incoming peril shielding Anakin and adjacent allies for 1 turn.'],
    ['Form V Djem So & Force Slam', 'Close Lightsaber cleave (1 sq) or ranged Force Push slam up to 3 squares—fells target AND freezes a neighbor (Ends turn).'],
    ['Defiant Force Stance', 'Grants 1-turn immunity and FREEZES adjacent enemies in awe!'],
    ['Djem So Lightsaber Duel', 'Close-range blue Lightsaber diagonal slash (1 square) piercing shields (Ends turn).'],
    ['Force Jump Ambush', 'Soars effortlessly in an L-shape to strike down a foe through shields (Ends turn).'],
    ['Force Push Vanguard', 'Close-range Force Push (1 square ahead) shoving pawns 2 tiles back AND locking their abilities!']
  ),
  'chaos-obi-wan': kit(
    'chaos-obi-wan',
    ['High Ground Sanctuary', 'Soresu perfection shields Obi-Wan and adjacent allies for 1 turn.'],
    ['High Ground Force Push', 'Close Lightsaber finish (1 sq) or ranged Force Repulse wave up to 3 squares, freezing a neighbor (Ends turn).'],
    ['Unbreakable Soresu Form', 'Grants 1-turn immunity and locks enemy abilities within 2 squares!'],
    ['Soresu Lightsaber Parry', 'Close-range blue Lightsaber diagonal cut (1 square), freezing a neighbor (Ends turn).'],
    ['Kenobi Force Vault', 'Arcs over blockers in an L-shape straight through shields (Ends turn).'],
    ['Jedi Force Repel', 'Close-range Force Push (1 square ahead) knocking frontline pawns 2 tiles back AND freezing them!']
  ),
  'chaos-darth-vader': kit(
    'chaos-darth-vader',
    ['Imperial Iron Ward', 'Suffocating dark aura shields Vader and adjacent allies for 1 turn.'],
    ['Hallway Wrath & Force Choke', 'Close crimson Saber finish (1 sq) or ranged Force Choke crush up to 3 squares—eliminates target AND freezes a neighbor (Ends turn).'],
    ['Dark Side Dread', 'Grants 1-turn immunity and FREEZES all adjacent enemy non-Kings!'],
    ['Crimson Lightsaber Slash', 'Close-range diagonal Lightsaber cut (1 square) piercing shields (Ends turn).'],
    ['Saber Throw Ambush', 'Hurls his spinning crimson blade in an L-shape through shields (Ends turn).'],
    ['Dark Force Wave Push', 'Close-range Force Shove (1 square ahead) pushing pawns 2 tiles back AND locking their abilities!']
  ),
  'chaos-darth-sidious': kit(
    'chaos-darth-sidious',
    ['Shadow Empire Ward', 'Crackling violet lightning guards Sidious and adjacent allies for 1 turn.'],
    ['UNLIMITED POWER Storm', 'Unleashes branching Force Lightning up to 6 squares—SHATTERS SHIELDS and vaporizes a foe (Ends turn).'],
    ['Sith Master Barrier', 'Grants 1-turn immunity and blasts adjacent enemies back with lightning!'],
    ['Force Lightning Arc', 'Zaps diagonally up to 4 squares straight through shields (Ends turn).'],
    ['Corkscrew Spin Leap', 'Whirls screeching in an L-shape over blockers through shields (Ends turn).'],
    ['Shockwave Surge Push', 'Blasts purple lightning up to 3 squares ahead forcing enemy pawns 2 tiles back.']
  ),
  'chaos-darth-maul': kit(
    'chaos-darth-maul',
    ['Zabrak Vigilance Ward', 'Spins twin crimson blades protecting self and adjacent allies for 1 turn.'],
    ['Double-Bladed Saber Throw', 'Close twin-blade cyclone (1 sq) or spinning Saber Throw up to 3 squares—fells target AND freezes a neighbor (Ends turn).'],
    ['Staff-Deflect Stance', 'Grants 1-turn immunity and FREEZES adjacent enemies!'],
    ['Twin-Blade Lightsaber Cut', 'Close-range double-bladed diagonal slash (1 square) through shields (Ends turn).'],
    ['Sith Acrobat Leap', 'Flips in a fierce L-shape straight through shields (Ends turn).'],
    ['Fury Kick Vanguard', 'Close-range Force kick (1 square ahead) shoving pawns 2 tiles back AND locking their abilities!']
  ),
  'chaos-mace-windu': kit(
    'chaos-mace-windu',
    ['Jedi Council Ward', 'Radiates amethyst resolve protecting Windu and adjacent allies for 1 turn.'],
    ['Vaapad Force Crush', 'Close Purple Lightsaber cleave (1 sq) or ranged telekinetic Force Crush up to 3 squares—fells target AND freezes a neighbor (Ends turn).'],
    ['Inner Focus Bastion', 'Grants 1-turn immunity and FREEZES adjacent enemies!'],
    ['Vaapad Lightsaber Duel', 'Close-range purple Lightsaber diagonal slash (1 square) through shields (Ends turn).'],
    ['Shatterpoint Vault', 'Leaps cleanly over blockers in an L-shape to strike down a foe through shields (Ends turn).'],
    ['Kinetic Force Push', 'Close-range Force Push (1 square ahead) hurling pawns 2 tiles back AND locking their abilities!']
  ),
  'chaos-yoda': kit(
    'chaos-yoda',
    ['Grand Master Force Ward', 'Serene emerald Force dome shields Yoda and adjacent allies for 1 turn.'],
    ['Ataru & Force Repulse', 'Close emerald Lightsaber strike (1 sq) or ranged Force Wave up to 3 squares, felling target and freezing a neighbor (Ends turn).'],
    ['Force Absorb Serenity', 'Grants 1-turn immunity and locks enemy abilities within 2 squares!'],
    ['Ataru Lightsaber Cut', 'Close-range emerald Lightsaber diagonal strike (1 square), freezing nearby threats (Ends turn).'],
    ['Flipping Ataru Leap', 'Springs over blockers in an agile L-shape through shields (Ends turn).'],
    ['Force Wave Push', 'Close-range serene Force Push (1 square ahead) shoving pawns 2 tiles back AND freezing them!']
  ),
};
