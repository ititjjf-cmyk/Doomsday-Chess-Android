import { AbilityDef, PieceType } from './chessTypes';
import { ARK_META, ARK_ROSTER, ArkArchetype, ArkCombatRange } from './arkRoster';

function kit(
  characterId: string,
  k: [string, string],
  q: [string, string],
  r: [string, string],
  b: [string, string],
  n: [string, string],
  p: [string, string],
  kinds?: Partial<Record<PieceType, AbilityDef['kind']>>
): Record<PieceType, AbilityDef> {
  return {
    k: { characterId, name: k[0], shortDesc: k[1], kind: kinds?.k ?? 'single-target' },
    q: { characterId, name: q[0], shortDesc: q[1], kind: kinds?.q ?? 'single-target' },
    r: { characterId, name: r[0], shortDesc: r[1], kind: kinds?.r ?? 'instant' },
    b: { characterId, name: b[0], shortDesc: b[1], kind: kinds?.b ?? 'single-target' },
    n: { characterId, name: n[0], shortDesc: n[1], kind: kinds?.n ?? 'single-target' },
    p: { characterId, name: p[0], shortDesc: p[1], kind: kinds?.p ?? 'single-target' },
  };
}

const CUSTOM_ARK_KITS: Record<string, Record<PieceType, AbilityDef>> = {
  'ark-king-titan': kit(
    'ark-king-titan',
    ['Element Vein Sanctuary', 'Purple corrupted energy shields King Titan and adjacent allies for 1 turn.'],
    ['Omega Meteor Bombardment', 'Rains corrupted Element asteroids up to 4 squares—erases target AND blasts ALL adjacent foes outward (Ends turn).'],
    ['Corruption Node Surge', 'Grants 1-turn immunity and violently pushes adjacent enemies 1 tile back!'],
    ['Corrupted Claw Sweep', 'Close-range diagonal corrupted claw smash (1 square), knocking neighbors away (Ends turn).'],
    ['Tail Sweep Leap', 'Smashes across an L-shaped arc over pieces, crushing target and stunning a neighbor (Ends turn).'],
    ['Corrupted Horde Rush', 'Unleashes Element tremors up to 2 squares ahead driving pawns 2 tiles back and staggering them!']
  ),
  'ark-phoenix': kit(
    'ark-phoenix',
    ['Ashes of Rebirth Ward', 'Warm solar flame protects Phoenix and adjacent allies for 1 turn.'],
    ['Supernova Rebirth Dive', 'Blazes up to 5 squares—eliminates target AND shields all allies adjacent to Phoenix (Ends turn).'],
    ['Solar Flame Cocoon', 'Wraps in golden fire for 1-turn immunity AND shields adjacent allies!'],
    ['Fireball Trail Diagonal', 'Streaks burning embers diagonally up to 4 squares while shielding self/allies (Ends turn).'],
    ['Scorched Sky Swoop', 'Soars in an L-shape over blockers to ignite a foe and rally allies (Ends turn).'],
    ['Solar Heat Push', 'Pushes golden flame ahead, driving pawns back and granting self a protective ward!']
  ),
  'ark-dragon': kit(
    'ark-dragon',
    ['Guardian Roar Ward', 'Roars across the volcanic arena shielding self and adjacent allies for 1 turn.'],
    ['Molten Dragonfire Breath', 'Sweeps blazing fireballs up to 6 squares—SHATTERS SHIELDS and incinerates a foe (Ends turn).'],
    ['Obsidian Scale Bastion', 'Grants 1-turn capture immunity and pushes adjacent enemies back with wing gales!'],
    ['Inferno Wing Diagonal', 'Rakes scorching dragonfire diagonally up to 4 squares through shields (Ends turn).'],
    ['Volcanic Dive Leap', 'Drops in an L-shape over blockers straight through shields (Ends turn).'],
    ['Ember Surge Push', 'Blasts blistering fire forward to knock enemy pawns 2 tiles back.']
  ),
  'ark-fire-wyvern': kit(
    'ark-fire-wyvern',
    ['Cinder Wing Ward', 'Circulates protective heat shielding self and adjacent allies for 1 turn.'],
    ['Scorching Flame Stream', 'Unleashes continuous fire up to 6 squares—SHATTERS SHIELDS and scorches a foe (Ends turn).'],
    ['Thermal Updraft Shield', 'Grants 1-turn capture immunity and blows adjacent foes back!'],
    ['Fire Breath Diagonal', 'Incinerates diagonal lanes up to 4 squares straight through shields (Ends turn).'],
    ['Dune Swoop Ambush', 'Vaults in an L-shape over blockers with flaming jaws through shields (Ends turn).'],
    ['Flame Gust Vanguard', 'Sweeps hot fire straight ahead pushing enemy pawns 2 tiles back.']
  ),
  'ark-ice-wyvern': kit(
    'ark-ice-wyvern',
    ['Permafrost Wing Ward', 'Envelops self and adjacent allies in icy mist for 1 turn.'],
    ['Blizzard Frost Stream', 'Strikes up to 5 squares—fells target AND FREEZES all enemies adjacent to impact (Ends turn).'],
    ['Glacial Armor Burst', 'Grants 1-turn immunity and FREEZES all adjacent enemy non-Kings!'],
    ['Frost Bite Diagonal', 'Launches jagged ice breath diagonally up to 4 squares, freezing nearby foes (Ends turn).'],
    ['Snowstorm Dive Leap', 'Swoops over blockers in an L-shape, chilling nearby enemies solid (Ends turn).'],
    ['Frost Gale Push', 'Blows biting ice ahead, pushing pawns 2 tiles back AND freezing them!']
  ),
  'ark-lightning-wyvern': kit(
    'ark-lightning-wyvern',
    ['Static Dome Ward', 'Crackles an electric shield around self and adjacent allies for 1 turn.'],
    ['Overcharge Plasma Beam', 'Fires a high-voltage beam up to 6 squares—SHATTERS SHIELDS and vaporizes a foe (Ends turn).'],
    ['Thundercloud Surge', 'Grants 1-turn immunity and shocks adjacent enemies back!'],
    ['Arc Bolt Diagonal', 'Chains crackling lightning diagonally up to 4 squares through shields (Ends turn).'],
    ['Bolt Dive Ambush', 'Drops in an L-shape flash straight through shields (Ends turn).'],
    ['Shock Pulse Push', 'Blasts electric current ahead knocking enemy pawns 2 tiles back.']
  ),
  'ark-poison-wyvern': kit(
    'ark-poison-wyvern',
    ['Toxic Haze Sanctuary', 'Veils self and adjacent allies in noxious mist for 1 turn.'],
    ['Acidic Venom Mortar', 'Hurls corrosive orbs up to 5 squares—fells target AND LOCKS abilities of adjacent foes (Ends turn).'],
    ['Chitin Venom Burst', 'Grants 1-turn immunity and locks abilities of all adjacent enemies!'],
    ['Poison Glob Diagonal', 'Lobs toxic venom diagonally up to 4 squares, locking nearby abilities (Ends turn).'],
    ['Viper Wing Ambush', 'Leaps in an L-shape over blockers, poisoning adjacent foes (Ends turn).'],
    ['Miasma Wave Push', 'Rolls green toxin straight ahead forcing pawns 2 tiles back AND locking their abilities!']
  ),
  'ark-mosasaurus': kit(
    'ark-mosasaurus',
    ['Tidal Basin Ward', 'Churns protective waves shielding self and adjacent allies for 1 turn.'],
    ['Leviathan Breach Bite', 'Close-range breach bite on an adjacent enemy (1 square)—SHATTERS SHIELDS and shoves a neighbor away (Ends turn).'],
    ['Abyssal Pressure Guard', 'Grants 1-turn capture immunity and splashes adjacent foes back!'],
    ['Riptide Tail Diagonal', 'Close-range diagonal tail smash (1 square) straight through shields (Ends turn).'],
    ['Depths Ambush Leap', 'Breaches in an L-pattern over blockers through shields (Ends turn).'],
    ['Tidal Surge Push', 'Close-range ocean surge (1 square ahead) pushing enemy pawns 2 tiles back.']
  ),
  'ark-yutyrannus': kit(
    'ark-yutyrannus',
    ['Alpha Courage Domain', 'Commanding roar steels Yutyrannus and all adjacent allies with 1-turn capture protection.'],
    ['Fear & Courage Roar', 'Strikes up to 4 squares, empowers adjacent allies with shields, AND fear-pushes enemy neighbors 1 tile away (Ends turn).'],
    ['Tactician’s Pack Bastion', 'Grants 1-turn immunity AND shields up to 2 adjacent allies in formation!'],
    ['Warlord Feather Sweep', 'Sweeps diagonal lines up to 3 squares while empowering nearby allies (Ends turn).'],
    ['Snow-Peak Pack Leap', 'Bounds in an L-shape over blockers to shatter a foe and shield self (Ends turn).'],
    ['Terror Roar Vanguard', 'Roars down the file, shoving enemy pawns 2 tiles back while fortifying self!']
  ),
  'ark-giganotosaurus': kit(
    'ark-giganotosaurus',
    ['Apex Rage Domain', 'Blood-curdling roar wards Giganotosaurus and adjacent allies for 1 turn.'],
    ['Gnash Bleed Execution', 'Close-range serrated bite (1 sq)—SHATTERS SHIELDS and blasts nearby enemies outward (Ends turn).'],
    ['Fury Meter Hardening', 'Enters berserk rage for 1-turn immunity and knocks ALL adjacent foes back!'],
    ['Raging Jaw Diagonal', 'Close-range diagonal bite (1 square) piercing any shield (Ends turn).'],
    ['Titan-Killer Lunge', 'Crashes in an L-shape over pieces straight through shields (Ends turn).'],
    ['Rage Heartbeat Shove', 'Close-range heavy headbutt (1 sq ahead) slamming enemy pawns 2 tiles back.']
  ),
  'ark-shadowmane': kit(
    'ark-shadowmane',
    ['Bioluminescent Cloak Ward', 'Hides self and adjacent allies in shimmering water mist for 1 turn.'],
    ['Chain Shadow-Blink', 'Phases up to 4 squares—eliminates target AND freezes an adjacent foe in poison stun (Ends turn).'],
    ['Hydration Thorn Armor', 'Gains 1-turn immunity and LOCKS abilities of nearby enemies within 2 squares!'],
    ['Venom Lionfish Slash', 'Slices diagonally up to 3 squares through shields and chills a neighbor (Ends turn).'],
    ['Cloaked L-Warp Strike', 'Blinks through invisibility in an L-shape straight through shielded defenders (Ends turn).'],
    ['Thorn-Scale Vanguard', 'Pounces forward pushing enemy pawns 2 tiles back AND freezing them!']
  ),
  'ark-snow-owl': kit(
    'ark-snow-owl',
    ['Encapsulation Sanctuary', 'Radiates cryo-healing mist around Snow Owl and adjacent allies, cleansing freeze/lock and granting shields.'],
    ['Cryo-Healing Encapsulation', 'Heals, cleanses, and shields any ally on the board plus all neighbors—100% pure non-lethal support!'],
    ['Frozen Stasis Shell', 'Encases Snow Owl in restorative ice armor (1-turn immunity), shields adjacent allies, and raises a protective ring.'],
    ['Encapsulate or Dive Freeze', 'Heals/shields an ally within 5 sq OR harmlessly FREEZES an unprotected enemy non-King within 4 sq.'],
    ['Swift Owl Rescue', 'Cleanses freeze/lock and swaps places with a friendly non-King within 4 sq, shielding both!'],
    ['Winged Thermal Aura', 'Cleanses & shields self or an adjacent ally and emits a warming ring that slows enemy pawns.']
  ),
  'ark-daeodon': kit(
    'ark-daeodon',
    ['Hellpig Healing Pulse', 'Channels golden metabolic aura to cleanse and shield Daeodon and adjacent allies.'],
    ['Mass Metabolic Revival', 'Cleanses and shields any targeted ally across the board AND all adjacent teammates!'],
    ['Adrenaline Tank Aura', 'Activates 1-turn immunity, shields adjacent allies, and emits a defensive ring around Daeodon.'],
    ['Triage Healing Surge', 'Cleanses freeze/lock and shields an ally within 4 sq while raising a protective ward ring around them.'],
    ['Battle-Medic Swap', 'Cleanses and rescues an endangered ally within 4 sq by swapping places and shielding both!'],
    ['Purifying Grunt', 'Cleanses and shields self or an adjacent teammate plus puts up a warming ring around Daeodon.']
  ),
  'ark-oasisaur': kit(
    'ark-oasisaur',
    ['Living Oasis Sanctuary', 'Floating island springs cleanse and shield Oasisaur and every adjacent ally.'],
    ['Wellspring Tame Revival', 'Revives your strongest fallen non-King onto an open tile within 2 sq (+Shield, Ends turn) OR heals/shields allies within 5 sq!'],
    ['Sky-Spring Citadel', 'Activates 1-turn capture immunity, shields adjacent allies, and radiates a protective sanctuary ring.'],
    ['Oasis Pool Blessing', 'Cleanses freeze/lock and shields any teammate within 4 sq plus creates a protective ring around them.'],
    ['Sanctuary Drift Swap', 'Cleanses and swaps positions with a friendly non-King within 4 sq, shielding both allies!'],
    ['Verdant Dew Aura', 'Cleanses and shields self or an adjacent ally while shielding the square ahead with soothing mist.']
  ),
  'ark-unicorn': kit(
    'ark-unicorn',
    ['Mythic Blessing Ward', 'Cleanses status locks and grants sparkling shields to Unicorn and adjacent allies.'],
    ['Prismatic Sanctuary', 'Projects healing magic to cleanse and shield any teammate and all allies adjacent to them!'],
    ['Fabled Horn Bastion', 'Grants 1-turn immunity, shields adjacent allies, and conjures a shimmering ward ring.'],
    ['Rainbow Purify Ward', 'Cleanses freeze/lock and shields an ally within 4 sq, ringing their tile in protective light.'],
    ['Starlight Rescue Gallop', 'Cleanses and swaps with a friendly non-King within 4 sq, shielding both pieces!'],
    ['Lucky Charm Ward', 'Cleanses and shields self or an adjacent ally while raising a protective pawn-blocking ring.']
  ),
  'ark-quetzal': kit(
    'ark-quetzal',
    ['Sky-Platform Beacon', 'Deploys airborne shield cover protecting Quetzal and adjacent allies.'],
    ['Platform Saddled Airlift', 'Two-step airlift: select a friendly non-King within 4 sq, then drop it onto an empty tile within 2 sq—cleansing & shielding it (Ends turn)!'],
    ['Airborne Radar Ward', 'Grants 1-turn immunity, shields adjacent allies, and sonar-locks up to 4 enemy non-Kings within 3 sq.'],
    ['Relay Supply Drop', 'Switches places with a friendly non-King within 4 sq, cleansing both and shielding the rescued ally!'],
    ['High-Altitude Glide', 'Glides to an empty L-square (Ends turn), shielding adjacent allies and jamming nearby enemy abilities!'],
    ['Scout Flare Signal', 'Cleanses & shields adjacent ally OR harmlessly jams/freezes an unprotected enemy non-King 1–2 sq ahead.'],
    { q: 'two-step' }
  ),
  'ark-maewing': kit(
    'ark-maewing',
    ['Pouch Nanny Care', 'Nurtures Maewing and adjacent allies, cleansing locks and granting protective shields.'],
    ['Nurse-Glider Airlift', 'Two-step pouch airlift: carry a friendly non-King within 4 sq to an empty tile within 2 sq with a clean shield (Ends turn)!'],
    ['Belly-Slide Bastion', 'Gains 1-turn immunity, shields adjacent allies, and disrupts enemy abilities within 3 sq.'],
    ['Pouch Rescue Swap', 'Swaps places with a friendly non-King within 4 sq, cleansing both and shielding the carried ally!'],
    ['Sugar-Glider Leap', 'Glides onto an empty L-square (Ends turn), shielding nearby teammates and locking adjacent foes!'],
    ['Milk-Nurse Beacon', 'Cleanses & shields self/neighbor OR stuns an unprotected enemy non-King 1–2 sq ahead with belly-flop shockwave.'],
    { q: 'two-step' }
  ),
  'ark-diplodocus': kit(
    'ark-diplodocus',
    ['Gentle Titan Wall', 'Provides 1-turn immunity and shields adjacent allies—completely non-lethal!'],
    ['Whip-Tail Barricade', 'Erects a Force Field barricade on an empty square within 4 sq, shields nearby allies, and gently nudges adjacent enemies 1 tile away.'],
    ['Sauropod Blockade Stance', 'Activates 1-turn immunity + counter armor, shields allies, and nudges adjacent enemies back without harming them.'],
    ['Canopy Roadblock', 'Drops an impassable Force Field barricade within 3 sq and shields self!'],
    ['Long-Neck Bodyguard', 'Swaps with a friendly non-King within 3 sq, gaining capture immunity while shielding the rescued ally!'],
    ['Friendly Playful Nudge', 'Places a mini Force Field ahead OR harmlessly nudges enemy non-Kings up to 2 tiles backward (freezes if blocked).']
  ),
  'ark-stegosaurus': kit(
    'ark-stegosaurus',
    ['Hardened Plate Formation', 'Fortifies Stegosaurus with capture immunity and shields adjacent allies.'],
    ['Back-Plate Barricade', 'Plants an impassable Force Field within 4 sq, shields allies around it, and shoves adjacent enemies 1 tile outward.'],
    ['Heavy Plate Impale Guard', 'Grants 1-turn immunity + counter stance, shields adjacent allies, and pushes nearby foes 1 tile away.'],
    ['Plate Wall Anchor', 'Erects an impassable Force Field within 3 sq while shielding Stegosaurus.'],
    ['Armored Escort Swap', 'Swaps with a friendly non-King within 3 sq, fortifying self with immunity and shielding the rescued ally!'],
    ['Defensive Tail Shove', 'Raises a diagonal barricade OR harmlessly pushes an enemy non-King back up to 2 tiles.']
  ),
  'ark-pachyrhinosaurus': kit(
    'ark-pachyrhinosaurus',
    ['Calm Scent Dispersion', 'Shields nearby allies and jams enemy abilities adjacent to Pachyrhinosaurus.'],
    ['Enrage & Calm Cloud', 'Strips shields and inflicts FREEZE + ABILITY LOCK on an enemy non-King within 5 sq (and freezes up to 2 nearby foes; zero kills).'],
    ['Frill Scent Shield', 'Gains 1-turn immunity and blankets up to 4 unprotected foes within 2 sq in torpor lock + freeze!'],
    ['Scent Plume Lock', 'Strips shields and applies FREEZE + ABILITY LOCK to any enemy non-King within 4 sq.'],
    ['Nasal Fog Pounce', 'Freezes and locks an enemy non-King in an L-arc or 2 sq and nudges it 1 tile if open.'],
    ['Drowsy Mist Puff', 'Applies non-lethal FREEZE + ABILITY LOCK and nudges unprotected enemies 1–3 sq ahead.']
  ),
};

function generateArkKit(id: string, name: string, arch: ArkArchetype, range: ArkCombatRange): Record<PieceType, AbilityDef> {
  const closeLabel = range === 'melee' ? 'Close-range (1 sq)' : range === 'hybrid' ? 'Mid-range (up to 4 sq)' : 'Long-range (up to 6 sq)';
  const diagLabel = range === 'melee' ? 'Close diagonal (1 sq)' : range === 'hybrid' ? 'Diagonal (up to 3 sq)' : 'Diagonal (up to 4 sq)';
  const pawnRangeLabel = range === 'ranged' ? 'up to 3 squares ahead' : range === 'hybrid' ? 'up to 2 squares ahead' : '1 square ahead';

  switch (arch) {
    case 'titan-meteor':
      return kit(id,
        [`${name} Element Ward`, `Titanic Element energy shields ${name} and adjacent allies for 1 turn.`],
        [`${name} Cataclysm`, `${closeLabel} orbital slam—obliterates target AND blasts ALL adjacent enemies outward (Ends turn).`],
        [`${name} Bastion Quake`, `Gains 1-turn capture immunity and violently blasts adjacent foes 1 tile away!`],
        [`${name} Seismic Cleave`, `${diagLabel} smash knocking nearby enemies outward (Ends turn).`],
        [`${name} Colossal Drop`, `Bounds over blockers in an L-shape to crush target and stun an adjacent foe (Ends turn).`],
        [`${name} Tremor Advance`, `Slams ${pawnRangeLabel}, shoving enemy pawns 2 tiles back and freezing them!`]
      );
    case 'dragonfire':
      return kit(id,
        [`${name} Caldera Ward`, `Superheated ash shields ${name} and adjacent allies for 1 turn.`],
        [`${name} Inferno Breath`, `${closeLabel} molten torrent—SHATTERS SHIELDS and incinerates a foe (Ends turn).`],
        [`${name} Volcanic Carapace`, `Grants 1-turn capture immunity and pushes adjacent enemies back with heat blasts!`],
        [`${name} Flame Sweep`, `${diagLabel} burning cone slicing straight through shields (Ends turn).`],
        [`${name} Pyroclastic Dive`, `Leaps in an L-shape over blockers straight through shielded targets (Ends turn).`],
        [`${name} Magma Surge`, `Sweeps ${pawnRangeLabel}, knocking opposing frontline pawns 2 tiles back.`]
      );
    case 'frost-breath':
      return kit(id,
        [`${name} Cryo Sanctuary`, `Sub-zero frost shields ${name} and adjacent allies for 1 turn.`],
        [`${name} Absolute Blizzard`, `${closeLabel} ice gale—fells target AND FREEZES all adjacent enemy non-Kings (Ends turn).`],
        [`${name} Permafrost Shell`, `Grants 1-turn immunity and FREEZES all adjacent enemy non-Kings!`],
        [`${name} Glacial Lance`, `${diagLabel} frost blast freezing nearby enemies on impact (Ends turn).`],
        [`${name} Cryo-Dive Vault`, `Leaps over pieces in an L-shape, freezing an adjacent enemy solid (Ends turn).`],
        [`${name} Frostbite Push`, `Blasts frost ${pawnRangeLabel}, shoving pawns 2 tiles back AND freezing them!`]
      );
    case 'lightning-storm':
      return kit(id,
        [`${name} Faraday Ward`, `Crackling electric dome shields ${name} and adjacent allies for 1 turn.`],
        [`${name} High-Voltage Beam`, `${closeLabel} lightning lance—SHATTERS SHIELDS and vaporizes a foe (Ends turn).`],
        [`${name} Overcharge Guard`, `Grants 1-turn immunity and repels adjacent attackers with arc shock!`],
        [`${name} Arc Discharge`, `${diagLabel} chain lightning cutting straight through shields (Ends turn).`],
        [`${name} Stormflash Leap`, `Flashes in an L-shape over blockers to shatter shielded targets (Ends turn).`],
        [`${name} Shockwave Surge`, `Fires electric pulses ${pawnRangeLabel}, driving enemy pawns 2 tiles back.`]
      );
    case 'venom-acid':
      return kit(id,
        [`${name} Bio-Toxin Ward`, `Caustic mist protects ${name} and adjacent allies for 1 turn.`],
        [`${name} Corrosive Torpor`, `${closeLabel} venom burst—fells target AND LOCKS abilities of adjacent enemies (Ends turn).`],
        [`${name} Chitin Acid Shell`, `Grants 1-turn immunity and LOCKS abilities of all adjacent enemies!`],
        [`${name} Acidic Glob Sweep`, `${diagLabel} toxin volley locking nearby enemy abilities (Ends turn).`],
        [`${name} Neurotoxin Ambush`, `Springs over pieces in an L-shape, breaking shields and locking a foe (Ends turn).`],
        [`${name} Miasma Push`, `Spits venom ${pawnRangeLabel}, shoving pawns 2 tiles back AND locking their abilities!`]
      );
    case 'stealth-pounce':
      return kit(id,
        [`${name} Shadow Veil`, `Camouflages ${name} and adjacent allies for 1 turn.`],
        [`${name} Cloaked Execution`, `${closeLabel} ambush—strikes through camouflage and freezes an adjacent threat (Ends turn).`],
        [`${name} Thermal Camouflage`, `Turns invisible for 1-turn immunity and LOCKS nearby enemy abilities within 2 squares!`],
        [`${name} Ambush Talon`, `${diagLabel} stealth slash through shields, freezing a neighbor (Ends turn).`],
        [`${name} Phantom L-Pounce`, `Leaps silently over blockers in an L-shape straight through shields (Ends turn).`],
        [`${name} Pounce Vanguard`, `Lunges ${pawnRangeLabel}, driving enemy pawns 2 tiles back AND freezing them!`]
      );
    case 'apex-jaws':
      return kit(id,
        [`${name} Alpha Roar`, `Apex intimidation shields ${name} and adjacent allies for 1 turn.`],
        [`${name} Bone-Crush Bite`, `${closeLabel} savage bite—SHATTERS SHIELDS and knocks a neighbor away (Ends turn).`],
        [`${name} Primal Hide`, `Hardens primal scales for 1-turn capture immunity and roars adjacent foes back!`],
        [`${name} Serrated Slash`, `${diagLabel} jaw/claw tear slicing straight through shields (Ends turn).`],
        [`${name} Apex Ambush Leap`, `Hurls over blockers in an L-shape to crush even shielded defenders (Ends turn).`],
        [`${name} Predator Charge`, `Charges ${pawnRangeLabel}, smashing enemy frontline pawns 2 tiles back.`]
      );
    case 'seismic-stomp':
      return kit(id,
        [`${name} Herd Bastion`, `Heavy armored stance shields ${name} and adjacent allies for 1 turn.`],
        [`${name} Ground Shatter`, `${closeLabel} tectonic stomp—erases target AND blasts adjacent foes outward (Ends turn).`],
        [`${name} Living Fortress`, `Grants 1-turn immunity and knocks ALL adjacent foes 1 tile away!`],
        [`${name} Tail-Club Diagonal`, `${diagLabel} smash hurling neighbors outward (Ends turn).`],
        [`${name} Battering Vault`, `Crashes over pieces in an L-shape to smash target and stun a neighbor (Ends turn).`],
        [`${name} Stampede Shove`, `Rams ${pawnRangeLabel}, driving enemy pawns 2 tiles back and staggering them!`]
      );
    case 'pack-roar':
      return kit(id,
        [`${name} Pack Sanctuary`, `Rallying call shields ${name} and adjacent allies for 1 turn.`],
        [`${name} Courage Rally Strike`, `${closeLabel} strike that eliminates target AND shields all allies adjacent to ${name} (Ends turn).`],
        [`${name} Pack Aura Bastion`, `Grants 1-turn immunity AND shields adjacent allies in formation!`],
        [`${name} Flanking Rally`, `${diagLabel} precision strike while shielding nearby allies (Ends turn).`],
        [`${name} Pack Leader Leap`, `Vaults over pieces in an L-shape to fell target and bolster allies (Ends turn).`],
        [`${name} Inspiring Vanguard`, `Charges ${pawnRangeLabel}, shoving enemy pawns back while raising a ward!`]
      );
    case 'grapple-snare':
      return kit(id,
        [`${name} Tether Cocoon`, `Ensnaring silk/tentacles shield ${name} and adjacent allies for 1 turn.`],
        [`${name} Amber Snare Yank`, `${closeLabel} grapple—drags & eliminates target AND LOCKS nearby abilities (Ends turn).`],
        [`${name} Web-Trap Citadel`, `Grants 1-turn immunity and locks abilities of adjacent enemies!`],
        [`${name} Whip-Snare Diagonal`, `${diagLabel} grapple tear locking adjacent enemy abilities (Ends turn).`],
        [`${name} Swinging Grapple L`, `Swings over pieces in an L-shape, breaking shields and freezing a foe (Ends turn).`],
        [`${name} Resin Tether Push`, `Fires tethers ${pawnRangeLabel}, knocking pawns 2 tiles back AND locking abilities!`]
      );
    case 'tek-artillery':
      return kit(id,
        [`${name} Tek Shield Grid`, `Projects shimmering Tek forcefield around ${name} and adjacent allies for 1 turn.`],
        [`${name} Tek Plasma Salvo`, `${closeLabel} Tek artillery—SHATTERS SHIELDS and vaporizes a target (Ends turn).`],
        [`${name} Tek Dome Matrix`, `Activates hard-light armor for 1-turn immunity and pushes adjacent foes back!`],
        [`${name} Pulse Laser Diagonal`, `${diagLabel} precision Tek beam straight through shields (Ends turn).`],
        [`${name} Hyper-Thruster L`, `Engages thrusters in an L-shape over blockers through shields (Ends turn).`],
        [`${name} Cannon Barrage Push`, `Blasts Tek energy ${pawnRangeLabel} driving enemy pawns 2 tiles back.`]
      );
    case 'healer-sanctuary':
      return kit(id,
        [`${name} Healing Sanctuary`, `Pure support: cleanses freeze/lock and grants 1-turn shields to ${name} and adjacent allies.`],
        [`${name} Mass Sanctuary Cure`, `Cleanses and shields any ally on the board AND every teammate adjacent to them—100% non-lethal support!`],
        [`${name} Restorative Bastion`, `Grants ${name} 1-turn capture immunity, cleanses & shields adjacent allies, and raises a soothing ring.`],
        [`${name} Soothing Triage Ward`, `Cleanses freeze/lock and shields an ally within 4 sq while placing a protective ring around them.`],
        [`${name} Rescue Guardian Swap`, `Cleanses status locks and swaps places with a friendly non-King within 4 sq, shielding both allies!`],
        [`${name} Purifying Aura`, `Cleanses and shields self or an adjacent ally while raising a protective ward ring around ${name}.`]
      );
    case 'carrier-transport':
      return kit(id,
        [`${name} Escort Ward`, `Cleanses and shields ${name} and adjacent allies so the squad can reposition safely.`],
        [`${name} Tactical Airlift`, `Two-step transport: select an ally within 4 sq, then drop it onto an open tile within 2 sq (+Cleanse & Shield, Ends turn).`],
        [`${name} Relay Bastion`, `Grants ${name} 1-turn immunity, shields adjacent allies, and disrupts enemy abilities within 3 sq.`],
        [`${name} Relay Swap`, `Swaps places with a friendly non-King within 4 sq, cleansing both and shielding the transported ally!`],
        [`${name} Glider Reposition`, `Glides to an empty L-square (Ends turn), shielding adjacent allies and jamming adjacent enemy abilities!`],
        [`${name} Scout Utility Signal`, `Cleanses & shields an adjacent ally OR harmlessly jams/freezes an unprotected enemy non-King ahead.`],
        { q: 'two-step' }
      );
    case 'fortress-bastion':
      return kit(id,
        [`${name} Living Bulwark`, `Fortifies ${name} with 1-turn immunity, cleanses locks, and shields adjacent allies.`],
        [`${name} Barricade Deployment`, `Places an impassable Force Field barricade within 4 sq, shields nearby allies, and nudges adjacent foes 1 tile away.`],
        [`${name} Fortress Shell`, `Activates 1-turn immunity + counter armor, shields adjacent allies, and repels adjacent foes 1 tile outward.`],
        [`${name} Rampart Pillar`, `Erects an impassable Force Field barricade on an open square within 3 sq and shields ${name}.`],
        [`${name} Bodyguard Swap`, `Swaps places with a friendly non-King within 3 sq, gaining capture immunity while shielding the rescued ally!`],
        [`${name} Shield-Wall Shove`, `Drops a mini Force Field ahead OR harmlessly pushes an enemy non-King backward up to 2 tiles (zero kills).`]
      );
    case 'torpor-control':
      return kit(id,
        [`${name} Suppression Ward`, `Shields ${name} and adjacent allies while jamming abilities of adjacent enemy non-Kings.`],
        [`${name} Torpor Tranquilizer`, `Non-lethal control: strips shields and inflicts FREEZE + ABILITY LOCK on an enemy non-King within 5 sq (plus up to 2 nearby foes).`],
        [`${name} Narcotic Cloud`, `Grants 1-turn capture immunity and blankets up to 4 unprotected enemy non-Kings within 2 sq in FREEZE + LOCK!`],
        [`${name} Venom Dart Control`, `Non-lethal shot: strips shields and inflicts FREEZE + ABILITY LOCK on any enemy non-King within 4 sq.`],
        [`${name} Snare & Sedate`, `Inflicts FREEZE + ABILITY LOCK on an unprotected enemy non-King in L-jump/2 sq and pulls/nudges it 1 tile if open.`],
        [`${name} Sedative Spray`, `Harmlessly applies FREEZE + ABILITY LOCK and a 1-tile shove to unprotected foes 1–3 sq ahead.`]
      );
  }
}

export const ARK_ROLE_ABILITIES: Record<string, Record<PieceType, AbilityDef>> = Object.fromEntries(
  Object.values(ARK_ROSTER).map((char) => {
    const custom = CUSTOM_ARK_KITS[char.id];
    if (custom) return [char.id, custom];
    const meta = ARK_META[char.id];
    return [
      char.id,
      generateArkKit(char.id, char.shortName, meta?.archetype ?? 'apex-jaws', meta?.range ?? 'melee'),
    ];
  })
);
