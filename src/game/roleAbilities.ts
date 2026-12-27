import { AbilityDef, PieceType } from './chessTypes';
import { getCharacter } from './roster';
import { CHAOS_ROLE_ABILITIES } from './chaosRoleAbilities';
import { ARK_ROLE_ABILITIES } from './arkRoleAbilities';

export const ROLE_NAMES: Record<PieceType, string> = {
  k: 'King',
  q: 'Queen',
  r: 'Rook',
  b: 'Bishop',
  n: 'Knight',
  p: 'Pawn',
};

export const CHARACTER_ROLE_ABILITIES: Record<string, Record<PieceType, AbilityDef>> = {
  // ===== DRAGON BALL SUPER =====
  'anime-goku': {
    k: {
      characterId: 'anime-goku',
      name: 'Ultra Instinct Domain',
      shortDesc: 'Protects Goku and all adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-goku',
      name: 'Mastered UI Kamehameha',
      shortDesc: 'Fires an overwhelming Kamehameha up to 4 squares in any queen direction to fell an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-goku',
      name: 'God Ki Bastion',
      shortDesc: 'Anchors down with godly ki, rendering himself completely immune to capture and knockback for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-goku',
      name: 'Instant Transmission Strike',
      shortDesc: 'Phases diagonally up to 3 squares to strike through enemy lines (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-goku',
      name: 'Kaio-ken Meteor Leap',
      shortDesc: 'Leaps in an L-shape over obstacles to smash an enemy pawn or knight (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-goku',
      name: 'Spirit Bomb Vanguard Rush',
      shortDesc: 'Channels frontline ki 1-2 tiles straight ahead to shatter enemy vanguard defenses and push pawns.',
      kind: 'single-target',
    },
  },

  'anime-vegeta': {
    k: {
      characterId: 'anime-vegeta',
      name: 'Royal Saiyan Pride',
      shortDesc: 'Ultra Ego aura commands the battlefield, protecting self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-vegeta',
      name: 'Ultra Ego Final Flash',
      shortDesc: 'Charges a colossal purple wave across 4 squares felling any targeted enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-vegeta',
      name: 'Big Bang Bastion',
      shortDesc: 'Detonates a dense ki sphere that locks file and grants 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-vegeta',
      name: 'Gamma Burst Flash',
      shortDesc: 'Piercing twin ki beams slice along diagonal lanes up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-vegeta',
      name: 'Galick Gun Aerial Blitz',
      shortDesc: 'Leaps over blockers in an L-pattern to blast a target square with purple energy (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-vegeta',
      name: 'Dirty Fireworks Vanguard',
      shortDesc: 'Detonates explosive ki under first advancing enemy pawn, clearing a path forward.',
      kind: 'single-target',
    },
  },

  'anime-gohan': {
    k: {
      characterId: 'anime-gohan',
      name: 'Beast Awakening Domain',
      shortDesc: 'Explosive crimson Beast aura shields self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-gohan',
      name: 'Beast Makankosappo',
      shortDesc: 'Pierces through up to 4 squares in any queen direction to fell an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-gohan',
      name: 'Ultimate Saiyan Bulwark',
      shortDesc: 'Activates dense latent potential armor with 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-gohan',
      name: 'Masenko Diagonal Wave',
      shortDesc: 'Fires high-intensity Masenko along diagonal sightlines up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-gohan',
      name: 'Super Saiyan Burst Leap',
      shortDesc: 'Accelerates over obstacles in an L-shape to strike a designated enemy square (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-gohan',
      name: 'Ki Blast Volley Rush',
      shortDesc: 'Rapid yellow ki blasts straight forward, pushing enemy vanguard pawns back 2 tiles.',
      kind: 'single-target',
    },
  },

  'anime-piccolo': {
    k: {
      characterId: 'anime-piccolo',
      name: 'Orange Namekian Sanctuary',
      shortDesc: 'Massive Orange form projects a defensive ward shielding self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-piccolo',
      name: 'Special Beam Cannon Piercer',
      shortDesc: 'Spiral drill beam pierces across 4 squares to eliminate any enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-piccolo',
      name: 'Giant Namekian Fortress',
      shortDesc: 'Grows to giant stature, locking down rank and gaining complete capture immunity for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-piccolo',
      name: 'Light Grenade Diagonal',
      shortDesc: 'Condenses ki into a blinding sphere fired diagonally up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-piccolo',
      name: 'Stretchy Arm Vault',
      shortDesc: 'Extends elastic arm over blockers in an L-curve to yank and strike target piece (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-piccolo',
      name: 'Demon Hand Vanguard Push',
      shortDesc: 'Extends elongated green arms straight forward, shoving frontline pawns 2 tiles back.',
      kind: 'single-target',
    },
  },

  'anime-krillin': {
    k: {
      characterId: 'anime-krillin',
      name: 'Turtle Hermit Sanctuary',
      shortDesc: 'Veteran martial stance shields self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-krillin',
      name: 'Triple Destructo Disc',
      shortDesc: 'Hurls three razor energy discs up to 4 squares in queen directions to sever a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-krillin',
      name: 'Solar Flare Bastion',
      shortDesc: 'Blinds approaching attackers with Taiyoken, gaining 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-krillin',
      name: 'Scattering Bullet Diagonal',
      shortDesc: 'Curving ki bullets slice along diagonal lanes up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-krillin',
      name: 'Double Jump Vault',
      shortDesc: 'Acrobatic leap over blockers in an L-formation to drop with a martial sweep (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-krillin',
      name: 'Kienzan Vanguard Cut',
      shortDesc: 'Hurls razor-sharp golden disc straight ahead to slice through enemy pawn lines.',
      kind: 'single-target',
    },
  },

  'anime-android-17': {
    k: {
      characterId: 'anime-android-17',
      name: 'Android Barrier Sanctuary',
      shortDesc: 'Expands a spherical green energy dome protecting self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-android-17',
      name: 'Super Electric Strike',
      shortDesc: 'Discharges twin electric arcs up to 4 squares to blast an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-android-17',
      name: 'Infinite Energy Bulwark',
      shortDesc: 'Taps infinite reactor for an impenetrable shell with 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-android-17',
      name: 'Energy Ring Diagonal',
      shortDesc: 'Flings explosive energy rings diagonally up to 3 squares to strike foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-android-17',
      name: 'Ranger Parkour Leap',
      shortDesc: 'Agile parkour vault over pieces in an L-shape to strike a target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-android-17',
      name: 'Power Blitz Forward',
      shortDesc: 'Twin ki blasts fire straight ahead, pushing enemy vanguard pawns back 2 tiles.',
      kind: 'single-target',
    },
  },

  'anime-android-18': {
    k: {
      characterId: 'anime-android-18',
      name: 'Endless Stamina Sanctuary',
      shortDesc: 'Projects a cyan energy dome shielding self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-android-18',
      name: 'Sadistic Blitz Assault',
      shortDesc: 'Rushes with infinite stamina up to 4 squares to fell an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-android-18',
      name: 'Infinity Shield Bastion',
      shortDesc: 'Maintains an unyielding energy barrier granting total 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-android-18',
      name: 'Destructo Disc Diagonal',
      shortDesc: 'Curves a razor disc diagonally across 3 squares to slice through enemy pieces (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-android-18',
      name: 'Acrobatic Flank Leap',
      shortDesc: 'Flips effortlessly over blockers in an L-shape to strike target from above (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-android-18',
      name: 'Infinity Bullet Push',
      shortDesc: 'Fires continuous energy rounds straight ahead to shatter enemy pawn defenses.',
      kind: 'single-target',
    },
  },

  'anime-frieza': {
    k: {
      characterId: 'anime-frieza',
      name: 'Galactic Tyrant Sanctuary',
      shortDesc: 'Crushing dark aura forces attackers to halt, shielding Frieza and allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-frieza',
      name: 'Black Death Beam',
      shortDesc: 'Pinpoint laser fired up to 4 squares to execute any non-King enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-frieza',
      name: 'Golden Emperor Bulwark',
      shortDesc: 'Encases body in dense telekinetic armor with total 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-frieza',
      name: 'Supernova Diagonal',
      shortDesc: 'Hurls a miniature sun along diagonal trajectories up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-frieza',
      name: 'Telekinetic Boulder Leap',
      shortDesc: 'Lifts debris to vault over pieces in an L-pattern and crush target tile (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-frieza',
      name: 'Death Saucer Vanguard',
      shortDesc: 'Twin tracking discs slice straight ahead, wiping out advancing enemy pawns.',
      kind: 'single-target',
    },
  },

  // ===== NARUTO SHIPPUDEN =====
  'anime-naruto': {
    k: {
      characterId: 'anime-naruto',
      name: 'Six Paths Hokage Cloak',
      shortDesc: 'Envelops self and adjacent allies in golden Kurama chakra armor for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-naruto',
      name: 'Super Tailed Beast Rasenshuriken',
      shortDesc: 'Hurls colossal wind-chakra disc up to 4 squares to eliminate a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-naruto',
      name: 'Kurama Avatar Bastion',
      shortDesc: 'Manifests golden chakra ribcage, granting complete capture immunity for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-naruto',
      name: 'Flying Raijin Diagonal Slice',
      shortDesc: 'Teleports along diagonal paths with yellow flash speed up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-naruto',
      name: 'Shadow Clone Vault',
      shortDesc: 'Leaps in an agile L-arc over intervening pieces to strike with twin Rasengan (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-naruto',
      name: 'Uzumaki Barrage Rush',
      shortDesc: 'Summons clones in a frontline charge, knocking opposing vanguard pawns back 2 tiles.',
      kind: 'single-target',
    },
  },

  'anime-sasuke': {
    k: {
      characterId: 'anime-sasuke',
      name: 'Indra Susanoo Sanctuary',
      shortDesc: 'Conjures purple Susanoo ribcage shielding self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-sasuke',
      name: 'Kirin Heavenly Strike',
      shortDesc: 'Calls thunder dragon from heavens to vaporize an enemy piece up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-sasuke',
      name: 'Perfect Susanoo Armor',
      shortDesc: 'Encased in armored chakra fortress with total 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-sasuke',
      name: 'Amenotejikara Diagonal Shift',
      shortDesc: 'Swaps places diagonally with an enemy or ally up to 3 squares away (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-sasuke',
      name: 'Chidori Stream Leap',
      shortDesc: 'Leaps over blockers with lightning speed in an L-pattern to strike target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-sasuke',
      name: 'Dragon Fire Vanguard',
      shortDesc: 'Spews dragon flames down the file to scorch away frontline pawn defenses.',
      kind: 'single-target',
    },
  },

  'anime-itachi': {
    k: {
      characterId: 'anime-itachi',
      name: 'Yata Mirror Sanctuary',
      shortDesc: 'Ethereal shield deflects attacks, shielding self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-itachi',
      name: 'Totsuka Blade Sealing',
      shortDesc: 'Thrusts sake-jar blade up to 4 squares to seal any targeted enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-itachi',
      name: 'Susanoo Ribcage Fortress',
      shortDesc: 'Surrounds body with blazing red chakra bones for 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-itachi',
      name: 'Tsukuyomi Illusion Diagonal',
      shortDesc: 'Casts crimson ocular genjutsu along diagonal lines up to 3 squares to freeze a foe (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-itachi',
      name: 'Crow Clone Leap',
      shortDesc: 'Dissolves into crows, vaulting over obstacles in an L-shape to strike a target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-itachi',
      name: 'Amaterasu Vanguard Flame',
      shortDesc: 'Ignites unquenchable black fire straight ahead on the first advancing enemy pawn.',
      kind: 'single-target',
    },
  },

  'anime-kakashi': {
    k: {
      characterId: 'anime-kakashi',
      name: 'Kamui Phasing Sanctuary',
      shortDesc: 'Phases space around himself, protecting self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-kakashi',
      name: 'Kamui Lightning Blade',
      shortDesc: 'Charges space-warped Raikiri to eliminate any enemy piece within 4 squares (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-kakashi',
      name: 'Mud Wall Doryuheki',
      shortDesc: 'Raises carved bulldog earthen wall granting total 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-kakashi',
      name: 'Kamui Diagonal Distortion',
      shortDesc: 'Bends space along diagonal lanes up to 3 squares to strike foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-kakashi',
      name: 'Lightning Hound Leap',
      shortDesc: 'Sends leaping lightning beast in an L-pattern over obstacles to zap target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-kakashi',
      name: 'Thousand Years Vanguard',
      shortDesc: 'Surges straight forward from behind, launching enemy pawns 2 squares back.',
      kind: 'single-target',
    },
  },

  'anime-madara': {
    k: {
      characterId: 'anime-madara',
      name: 'Heaven Concealed Sanctuary',
      shortDesc: 'Drops celestial meteor shield protecting self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-madara',
      name: 'Perfect Susanoo Cleave',
      shortDesc: 'Crystalline Susanoo blades slice through any enemy piece up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-madara',
      name: 'Chibaku Tensei Bulwark',
      shortDesc: 'Gravity sphere pulls dense earth, granting complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-madara',
      name: 'Tengai Shinsei Diagonal',
      shortDesc: 'Guides celestial debris along diagonal trajectories up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-madara',
      name: 'Majestic Attire Vault',
      shortDesc: 'Leaps over battle lines in armored Susanoo stride to stomp target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-madara',
      name: 'Great Fire Annihilation',
      shortDesc: 'Breathes a vast sea of flames forward, scorching enemy frontline pawns.',
      kind: 'single-target',
    },
  },

  'anime-hashirama': {
    k: {
      characterId: 'anime-hashirama',
      name: 'Sage Art: Wood Sanctuary',
      shortDesc: 'Sprouts divine wood pillars shielding self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-hashirama',
      name: 'True Several Thousand Hands',
      shortDesc: 'Titanic Buddha statue rains thousands of fists up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-hashirama',
      name: 'Rashomon Fivefold Gate',
      shortDesc: 'Summons 5 demonic gates granting complete immunity to capture for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-hashirama',
      name: 'Deep Forest Bloom Diagonal',
      shortDesc: 'Expands blooming wood branches along diagonal angles up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-hashirama',
      name: 'Wood Golem Vault',
      shortDesc: 'Steps on giant wood golem shoulder, vaulting over obstacles in an L-formation (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-hashirama',
      name: 'Wood Dragon Vanguard',
      shortDesc: 'Launches wooden dragon straight ahead, sweeping away frontline pawns.',
      kind: 'single-target',
    },
  },

  'anime-pain': {
    k: {
      characterId: 'anime-pain',
      name: 'Almighty Push Sanctuary',
      shortDesc: 'Projects repelling gravity field around self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-pain',
      name: 'Chibaku Tensei Devastation',
      shortDesc: 'Creates gravity core up to 4 squares away crushing target into mini-moon (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-pain',
      name: 'Preta Path Absorption',
      shortDesc: 'Absorbs all physical and magical attacks for 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-pain',
      name: 'Asura Path Missiles Diagonal',
      shortDesc: 'Fires guided missiles along diagonal paths up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-pain',
      name: 'Animal Path Summon Vault',
      shortDesc: 'Giant bird swoops over obstacles in an L-shape to strike a target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-pain',
      name: "Bansho Ten'in Frontline",
      shortDesc: 'Gravitational pull straight ahead slams and pushes enemy frontline pawns.',
      kind: 'single-target',
    },
  },

  // ===== ONE PIECE =====
  'anime-luffy': {
    k: {
      characterId: 'anime-luffy',
      name: "Emperor's Haki Domain",
      shortDesc: "Advanced Conqueror's Haki shields self and adjacent allies from capture for 1 turn.",
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-luffy',
      name: 'Gear 5: Bajrang Gun',
      shortDesc: 'Giant fist crushes any targeted enemy piece up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-luffy',
      name: 'Gear 4: Tankman Fortress',
      shortDesc: 'Inflates into rubber fortress absorbing all hits with total 1-turn immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-luffy',
      name: 'Gum-Gum Whip Diagonal',
      shortDesc: 'Stretches rubber legs diagonally across 3 squares to fell enemy pieces (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-luffy',
      name: 'Gum-Gum Rocket Leap',
      shortDesc: 'Catapults over pieces in elastic L-trajectory to crash down on target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-luffy',
      name: 'Gum-Gum Gatling Rush',
      shortDesc: 'Rapid rubber punches straight ahead blast through enemy vanguard pawns.',
      kind: 'single-target',
    },
  },

  'anime-zoro': {
    k: {
      characterId: 'anime-zoro',
      name: 'King of Hell Sanctuary',
      shortDesc: "Conqueror's Enma aura protects Zoro and adjacent allies for 1 turn.",
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-zoro',
      name: 'Billion-Fold World Slash',
      shortDesc: 'Multi-blade flash blitzes up to 4 squares in queen directions to cut down a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-zoro',
      name: 'Dragon Shock Bulwark',
      shortDesc: 'Plants three heavy swords into earth for complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-zoro',
      name: 'Ashura Nine-Sword Diagonal',
      shortDesc: 'Nine demonic blades sweep diagonally across 3 squares to slice foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-zoro',
      name: 'Flying Dragon Blaze Leap',
      shortDesc: 'Leaps high over obstacles in an L-formation with a fiery vertical slash (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-zoro',
      name: 'Oni Giri Vanguard Cut',
      shortDesc: 'Forward cross-cut dashes straight ahead, slashing enemy pawn lines.',
      kind: 'single-target',
    },
  },

  'anime-sanji': {
    k: {
      characterId: 'anime-sanji',
      name: "Cook's Code Sanctuary",
      shortDesc: 'Chivalrous flame aura shields self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-sanji',
      name: 'Ifrit Jambe: Boeuf Burst',
      shortDesc: 'Blue flame kick rushes up to 4 squares to fell an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-sanji',
      name: 'Germa Exoskeleton Bulwark',
      shortDesc: 'Scientific exoskeleton grants complete 1-turn immunity to capture.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-sanji',
      name: 'Flanchet Strike Diagonal',
      shortDesc: 'Spins diagonally across 3 squares with flaming kicks to fell pieces (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-sanji',
      name: 'Sky Walk Aerial Leap',
      shortDesc: 'Vaults over obstacles in an L-shape using rapid air kicks to strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-sanji',
      name: 'Party Table Kick Rush',
      shortDesc: 'Spinning handstand kick straight ahead pushes enemy pawns 2 tiles back.',
      kind: 'single-target',
    },
  },

  // ===== JUJUTSU KAISEN =====
  'anime-gojo': {
    k: {
      characterId: 'anime-gojo',
      name: 'Unlimited Void Sanctuary',
      shortDesc: 'Infinite knowledge domain shields Gojo and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-gojo',
      name: 'Hollow Purple',
      shortDesc: 'Imaginary mass erases everything in a straight beam up to 4 squares (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-gojo',
      name: 'Infinity Barrier Bastion',
      shortDesc: 'Slows incoming attacks to zero, granting Gojo total 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-gojo',
      name: 'Blue: Space Compression',
      shortDesc: 'Compresses diagonal space up to 3 tiles to eliminate an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-gojo',
      name: 'Red: Repulsion Vault',
      shortDesc: 'Repulsive cursed energy launches Gojo over blockers in an L-shape to strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-gojo',
      name: 'Black Flash Vanguard',
      shortDesc: 'Cursed energy distortion strikes straight ahead, shattering enemy pawns.',
      kind: 'single-target',
    },
  },

  'anime-sukuna': {
    k: {
      characterId: 'anime-sukuna',
      name: 'Malevolent Shrine Domain',
      shortDesc: 'Demonic shrine aura protects Sukuna and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-sukuna',
      name: 'World Cutting Slash',
      shortDesc: 'Bisects the fabric of space, cleaving an enemy piece anywhere within 4 squares (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-sukuna',
      name: 'Four-Armed Cursed Bastion',
      shortDesc: 'Hardened cursed energy shield grants complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-sukuna',
      name: 'Cleave: Diagonal Dissection',
      shortDesc: 'Tailored slash along diagonal lanes up to 3 squares slices enemy pieces (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-sukuna',
      name: 'Fire Arrow: Kamino Leap',
      shortDesc: 'Leaps over defenses in an L-pattern and releases an incinerating flame arrow (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-sukuna',
      name: 'Dismantle: Vanguard Slash',
      shortDesc: 'Flying invisible blades straight ahead dice through opposing vanguard pawns.',
      kind: 'single-target',
    },
  },

  'anime-yuji': {
    k: {
      characterId: 'anime-yuji',
      name: 'Divergent Resolve Sanctuary',
      shortDesc: 'Unbreakable physical grit projects a protective perimeter for self and allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-yuji',
      name: 'Soul-Dismantle Barrage',
      shortDesc: 'Continuous chain of Black Flashes up to 4 squares away fells an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-yuji',
      name: 'Blood Armor Bulwark',
      shortDesc: 'Hardens blood armor around torso, gaining complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-yuji',
      name: 'Piercing Blood Diagonal',
      shortDesc: 'Compressed supersonic blood jets fire diagonally up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-yuji',
      name: 'Superhuman Agility Leap',
      shortDesc: 'High jump clears intervening pieces in an L-shape to strike destination (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-yuji',
      name: 'Divergent Fist Vanguard',
      shortDesc: 'Double-impact punch straight ahead smashes enemy frontline pawns.',
      kind: 'single-target',
    },
  },

  'anime-yuta': {
    k: {
      characterId: 'anime-yuta',
      name: 'True Love Sanctuary',
      shortDesc: 'Rika manifests her vast cursed aura, shielding Yuta and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-yuta',
      name: 'Pure Love Beam',
      shortDesc: 'Unrestricted cursed blast through Rika up to 4 squares vaporizes a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-yuta',
      name: "Rika's Embrace Bulwark",
      shortDesc: 'Rika envelops Yuta entirely in her body, granting total 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-yuta',
      name: 'Thin Ice Missile Diagonal',
      shortDesc: 'Bends the sky diagonally up to 3 squares to shatter enemy defenses (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-yuta',
      name: 'Cursed Speech Vault',
      shortDesc: 'Utters "Crumble!" while leaping over pieces in an L-shape to strike a target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-yuta',
      name: 'Katana Cleave Vanguard',
      shortDesc: 'Dashes straight forward with cursed steel, cleaving enemy pawn lines.',
      kind: 'single-target',
    },
  },

  'anime-mahoraga': {
    k: {
      characterId: 'anime-mahoraga',
      name: 'Dharma Wheel Sanctuary',
      shortDesc: 'Eight-handled wheel creates adaptive barrier shielding self and allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-mahoraga',
      name: 'Sword of Extermination',
      shortDesc: 'Positive-energy blade strikes up to 4 squares to eradicate an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-mahoraga',
      name: 'Complete Adaptation Bulwark',
      shortDesc: 'Wheel spins once, adapting to all damage with complete 1-turn immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-mahoraga',
      name: 'Winged Slash Diagonal',
      shortDesc: 'Spreads spectral wings and cuts along diagonal angles up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-mahoraga',
      name: 'Divine General Vault',
      shortDesc: 'Giant stride clears obstacles in an L-pattern to smash down on target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-mahoraga',
      name: 'Wheel Spin Vanguard',
      shortDesc: 'Spins forward with crushing weight, flattening enemy frontline pawns.',
      kind: 'single-target',
    },
  },

  // ===== HUNTER X HUNTER =====
  'anime-gon': {
    k: {
      characterId: 'anime-gon',
      name: 'Friendship Vow Sanctuary',
      shortDesc: 'Unyielding resolve protects self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-gon',
      name: 'Jajanken: Paper Cannon',
      shortDesc: 'Hurls an explosive sphere of concentrated Nen up to 4 squares to blast a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-gon',
      name: 'Nen Guard: Ken Bastion',
      shortDesc: 'Concentrates 100% Nen into Ken defense, gaining 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-gon',
      name: 'Jajanken: Scissors Diagonal',
      shortDesc: 'Extends transmuter blade diagonally up to 3 squares to slice foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-gon',
      name: 'Fishing Rod Vault',
      shortDesc: 'Hooks high terrain to leap over obstacles in an L-shape and strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-gon',
      name: 'Jajanken: Rock Smash',
      shortDesc: 'Devastating Rock punch straight ahead, smashing frontline pawns.',
      kind: 'single-target',
    },
  },

  'anime-killua': {
    k: {
      characterId: 'anime-killua',
      name: 'Godspeed: Whirlwind Sanctuary',
      shortDesc: 'Electrical reflex aura shields self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-killua',
      name: 'Thunderbolt: Maximum Voltage',
      shortDesc: 'Discharges 100,000-volt spear of lightning up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-killua',
      name: 'Lightning Shroud Bulwark',
      shortDesc: 'Dense electrical cloak grants complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-killua',
      name: 'Electric Yo-Yo Diagonal',
      shortDesc: 'Hurls 50kg conductive yo-yos along diagonal lines up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-killua',
      name: 'Kanmuru Sprint Leap',
      shortDesc: 'Sprints at lightning speed over pieces in an L-formation to strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-killua',
      name: 'Snake Awakens Rush',
      shortDesc: 'Rips through frontline pawns straight ahead with dismembering claws.',
      kind: 'single-target',
    },
  },

  'anime-kurapika': {
    k: {
      characterId: 'anime-kurapika',
      name: 'Holy Chain Sanctuary',
      shortDesc: 'Sanctifies aura of self and adjacent allies, protecting them from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-kurapika',
      name: 'Chain Jail: Total Restraint',
      shortDesc: 'Binds an enemy piece within 4 squares in unbreakable Nen chains to fell it (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-kurapika',
      name: 'Dowsing Shield Bulwark',
      shortDesc: 'Swirls chains into high-speed defensive sphere for 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-kurapika',
      name: 'Steal Chain Diagonal',
      shortDesc: 'Extends syringe chain diagonally up to 3 squares to neutralize an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-kurapika',
      name: 'Emperor Time Vault',
      shortDesc: 'Enhances Nen to leap over blockers in an L-shape and strike target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-kurapika',
      name: 'Judgment Chain Pierce',
      shortDesc: 'Thrusts glowing chain straight forward, penetrating enemy pawn lines.',
      kind: 'single-target',
    },
  },

  // ===== ONE PUNCH MAN =====
  'anime-saitama': {
    k: {
      characterId: 'anime-saitama',
      name: 'Hero Presence Sanctuary',
      shortDesc: 'Unfazed stance deflecting all attacks for self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-saitama',
      name: 'Serious Punch',
      shortDesc: 'Earth-shattering blow that obliterates any targeted enemy piece across the board (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-saitama',
      name: 'Serious Sideways Jumps',
      shortDesc: 'Generates afterimage wall locking rank and granting total 1-turn immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-saitama',
      name: 'Serious Table Flip',
      shortDesc: 'Flips bedrock diagonally up to 3 squares to wipe out enemy pieces (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-saitama',
      name: 'Cratering Leap',
      shortDesc: 'Effortlessly leaps over all intervening pieces in an L-shape to strike target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-saitama',
      name: 'Consecutive Normal Punches',
      shortDesc: 'Flurry of straight punches knocks back and dismantles frontline pawns.',
      kind: 'single-target',
    },
  },

  'anime-genos': {
    k: {
      characterId: 'anime-genos',
      name: 'Core Safety Sanctuary',
      shortDesc: 'Energy barrier from incineration core shields self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-genos',
      name: 'Spiral Incineration Cannon',
      shortDesc: 'Dual-arm blast of infernal plasma up to 4 squares in any direction (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-genos',
      name: 'Reinforced Core Armor',
      shortDesc: 'Engages titanium plating and heat shield with 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-genos',
      name: 'Rocket Stomp Diagonal',
      shortDesc: 'Jet thrusters blast along diagonal trajectories up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-genos',
      name: 'Boost Attack Leap',
      shortDesc: 'Ignites jet boosters to rocket in an L-curve over obstacles to strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-genos',
      name: 'Machine Gun Blows Rush',
      shortDesc: 'Punches relentlessly straight ahead, shoving advancing frontline pawns back 2 tiles.',
      kind: 'single-target',
    },
  },

  // ===== BLEACH =====
  'anime-ichigo': {
    k: {
      characterId: 'anime-ichigo',
      name: 'Bankai Spiritual Sanctuary',
      shortDesc: 'Golden-black spiritual pressure shields self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-ichigo',
      name: 'Mugetsu: Final Getsuga',
      shortDesc: 'Unleashes black blade erasing a targeted enemy piece within 4 squares (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-ichigo',
      name: 'Blut Vene Bastion',
      shortDesc: 'Activates Quincy Blut Vene defense granting complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-ichigo',
      name: 'Getsuga Jujisho Diagonal',
      shortDesc: 'Crosses twin swords to fire a cross blast diagonally up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-ichigo',
      name: 'Flash Step Shunpo Leap',
      shortDesc: 'Warps instantaneously over blockers in an L-formation to slice target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-ichigo',
      name: 'Getsuga Tensho Rush',
      shortDesc: 'Releases black reiatsu crescent straight ahead, slicing enemy pawns.',
      kind: 'single-target',
    },
  },

  'anime-aizen': {
    k: {
      characterId: 'anime-aizen',
      name: 'Hogyoku Sovereign Sanctuary',
      shortDesc: 'The Hogyoku rejects harm, shielding Aizen and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-aizen',
      name: 'Kurohitsugi (Black Coffin)',
      shortDesc: 'Black gravity spears enclose and eliminate an enemy piece up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-aizen',
      name: 'El Escudo Fortress',
      shortDesc: 'Crystalline green barrier grants complete 1-turn immunity to capture.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-aizen',
      name: 'Kyoka Suigetsu Diagonal',
      shortDesc: 'Complete Hypnosis freezes and disorients foes diagonally up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-aizen',
      name: 'Hado #88 Flying Dragon',
      shortDesc: 'Warps above enemy lines in an L-shape, raining down a massive dragon blast (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-aizen',
      name: 'Raikaho Vanguard Lightning',
      shortDesc: 'Fires red lightning straight ahead down file to zap advancing enemy pawns.',
      kind: 'single-target',
    },
  },

  'anime-yhwach': {
    k: {
      characterId: 'anime-yhwach',
      name: 'The Almighty Sanctuary',
      shortDesc: 'Rewrites future threads, shielding Yhwach and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-yhwach',
      name: 'Saint Altar Obliteration',
      shortDesc: 'Steals power of an enemy piece up to 4 squares away and erases it (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-yhwach',
      name: 'Sankt Zwinger Fortress',
      shortDesc: 'Greatest Quincy defensive spell grants total 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-yhwach',
      name: 'Heilig Pfeil Diagonal',
      shortDesc: 'Fires sacred spirit arrows along diagonal lines up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-yhwach',
      name: 'Shadow Portal Leap',
      shortDesc: 'Steps through Quincy shadows over obstacles in an L-shape to strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-yhwach',
      name: 'Sankt Bogen Vanguard',
      shortDesc: 'Giant spirit bow shoots straight ahead, piercing through enemy pawn lines.',
      kind: 'single-target',
    },
  },

  // ===== FRIEREN =====
  'anime-frieren': {
    k: {
      characterId: 'anime-frieren',
      name: 'Goddess Protection Sanctuary',
      shortDesc: 'Ancient holy magic sets up a golden barrier shielding self and allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-frieren',
      name: 'Zoltraak Destruction Ray',
      shortDesc: 'Fires demon-piercing Zoltraak beam up to 4 squares to disintegrate a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-frieren',
      name: 'Defensive Magic Bulwark',
      shortDesc: 'Hexagonal mana shield absorbs all attacks with complete 1-turn immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-frieren',
      name: 'Judgement Ray Diagonal',
      shortDesc: 'Concentrated holy light blasts diagonally up to 3 squares to strike foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-frieren',
      name: 'Flight Magic Vault',
      shortDesc: 'Smooth flight magic glides over pieces in an L-arc to strike target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-frieren',
      name: 'Floral Spell Vanguard Push',
      shortDesc: 'Sprouts blooming flower field straight ahead, pushing enemy pawns back 2 tiles.',
      kind: 'single-target',
    },
  },

  // ===== JOJO =====
  'anime-jotaro': {
    k: {
      characterId: 'anime-jotaro',
      name: 'Star Platinum Sanctuary',
      shortDesc: 'Stops time for an instant to guard self and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-jotaro',
      name: 'ORA ORA ORA Barrage',
      shortDesc: 'Close-range 2-meter stand flurry: strip shield, freeze 1 turn, and punch 1 adjacent foe (8 dirs) back.',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-jotaro',
      name: 'Stand Defense Bulwark',
      shortDesc: 'Star Platinum crosses heavy arms for complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-jotaro',
      name: 'Star Platinum: Ora Stop',
      shortDesc: 'Close-range flurry: strip shield, freeze 1 turn, and punch 1 adjacent enemy (8 dirs) back.',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-jotaro',
      name: 'Stand Jump Leap',
      shortDesc: 'Kicks the ground launching in close to freeze and punch an adjacent enemy (8 dirs) back.',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-jotaro',
      name: 'Star Heavy Straight',
      shortDesc: 'Delivers a crushing close-range straight punch, freezing and pushing 1 adjacent enemy back.',
      kind: 'single-target',
    },
  },

  'anime-dio': {
    k: {
      characterId: 'anime-dio',
      name: 'The World: Reign Sanctuary',
      shortDesc: 'Time-halted pinnacle aura shields DIO and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-dio',
      name: 'ROADA ROLLA DA!',
      shortDesc: 'Drops 20-ton steamroller from frozen time up to 4 squares away to crush a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-dio',
      name: 'Vampiric Regeneration',
      shortDesc: 'High-speed vampiric healing grants complete 1-turn immunity to capture.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-dio',
      name: 'Knife Throw Diagonal',
      shortDesc: 'Hurls dozens of knives along diagonal lines up to 3 squares into enemy ranks (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-dio',
      name: 'Time Stop Leap Ambush',
      shortDesc: 'Freezes time to slip past obstacles in an L-shape behind an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-dio',
      name: 'Muda Muda Vanguard Rush',
      shortDesc: 'Yellow Stand punches down file rapidly, pulverizing advancing enemy pawns.',
      kind: 'single-target',
    },
  },

  // ===== SOLO LEVELING =====
  'anime-jinwoo': {
    k: {
      characterId: 'anime-jinwoo',
      name: 'Shadow Monarch Sanctuary',
      shortDesc: "Monarch's darkness envelops self and adjacent allies, shielding them for 1 turn.",
      kind: 'single-target',
    },
    q: {
      characterId: 'anime-jinwoo',
      name: "Arise: Monarch's Legion",
      shortDesc: 'Commands shadow marshals up to 4 squares away to eliminate a target (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'anime-jinwoo',
      name: 'Iron Body Fortress',
      shortDesc: 'Armored shadow guard locks position with complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'anime-jinwoo',
      name: "Ruler's Authority Diagonal",
      shortDesc: 'Telekinetically hurls daggers along diagonal axes up to 3 squares (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'anime-jinwoo',
      name: 'Shadow Step Ambush',
      shortDesc: 'Steps through shadow over obstacles in an L-shape behind enemy lines (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'anime-jinwoo',
      name: 'Kamish Dagger Rush',
      shortDesc: 'Dashes straight forward with twin daggers, piercing enemy frontline pawns.',
      kind: 'single-target',
    },
  },

  // ===== MARVEL HEROES & VILLAINS =====
  'captain-america': {
    k: {
      characterId: 'captain-america',
      name: 'Vibranium Shield Command',
      shortDesc: 'Raises the iconic shield to protect self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'captain-america',
      name: 'Avengers Assemble Rally',
      shortDesc: 'Full-offensive shield toss strikes an enemy target up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'captain-america',
      name: 'Shield Wall Bastion',
      shortDesc: 'Plants the shield into the floor, gaining complete immunity to capture for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'captain-america',
      name: 'Ricochet Toss Diagonal',
      shortDesc: 'Bounces the vibranium shield along diagonal paths up to 3 squares to strike foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'captain-america',
      name: 'Combat Acrobat Leap',
      shortDesc: 'Flips over obstacles in an L-pattern to deliver a diving shield strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'captain-america',
      name: 'Shield Bash Rush',
      shortDesc: 'Charges forward with a heavy bash, shoving enemy frontline pawns 2 tiles back.',
      kind: 'single-target',
    },
  },

  'dr-doom': {
    k: {
      characterId: 'dr-doom',
      name: 'Monarch of Latveria Sanctuary',
      shortDesc: 'Royal mystical wards shield Doom and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'dr-doom',
      name: 'Doomsday Magic Obliteration',
      shortDesc: 'Combines sorcery and tech to vaporize any targeted enemy piece within 4 squares (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'dr-doom',
      name: 'Latverian Force Field Bulwark',
      shortDesc: 'Deploys titanium-mesh force field granting total immunity to capture for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'dr-doom',
      name: 'Crimson Bands of Cyttorak',
      shortDesc: 'Casts mystical bands along diagonal lines up to 3 squares to fell foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'dr-doom',
      name: 'Teleportation Platform Vault',
      shortDesc: 'Teleports across intervening pieces in an L-formation to strike from behind (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'dr-doom',
      name: 'Doomblast Vanguard',
      shortDesc: 'Fires emerald gauntlet concussive beams straight ahead, shattering enemy pawns.',
      kind: 'single-target',
    },
  },

  thor: {
    k: {
      characterId: 'thor',
      name: 'All-Father Asgardian Sanctuary',
      shortDesc: 'Summons Odinforce lightning to ward off attackers, protecting self and allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'thor',
      name: 'God of Thunder Stormbreaker',
      shortDesc: 'Hurls Stormbreaker straight or diagonally up to 4 squares to annihilate a target piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'thor',
      name: 'Uru Hammer Bastion',
      shortDesc: 'Channels lightning into the ground, gaining complete immunity to capture for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'thor',
      name: 'Lightning Strike Diagonal',
      shortDesc: 'Calls down thunder along diagonal axes up to 3 squares away (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'thor',
      name: 'Mjolnir Flight Leap',
      shortDesc: 'Spins Mjolnir and flies in an L-curve over obstacles to deliver a thunderous strike (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'thor',
      name: 'Thunder Hammer Rush',
      shortDesc: 'Slams hammer down the file, blowing back and clearing frontline pawns.',
      kind: 'single-target',
    },
  },

  sentry: {
    k: {
      characterId: 'sentry',
      name: 'Golden Solar Sanctuary',
      shortDesc: 'Power of a million exploding suns shields self and adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'sentry',
      name: 'Solar Obliteration Beam',
      shortDesc: 'Fires devastating blinding energy up to 4 squares in any queen direction (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'sentry',
      name: 'Unstoppable Golden Bulwark',
      shortDesc: 'Invulnerable atomic density grants complete immunity to capture for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'sentry',
      name: 'Light-Speed Warp Diagonal',
      shortDesc: 'Streaks diagonally across 3 squares to disintegrate enemy units (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'sentry',
      name: 'Golden Flare Leap',
      shortDesc: 'Vaults in an L-arc over intervening pieces, unleashing a concussive shockwave (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'sentry',
      name: 'Solar Vanguard Push',
      shortDesc: 'Blasts bright photon waves straight ahead, pushing enemy frontline pawns 2 tiles back.',
      kind: 'single-target',
    },
  },

  'the-thing': {
    k: {
      characterId: 'the-thing',
      name: 'Ever-Lovin Sanctuary',
      shortDesc: 'Impenetrable rocky frame shields Ben and adjacent teammates from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'the-thing',
      name: "It's Clobberin' Time!",
      shortDesc: 'Tremendous Haymaker strikes an enemy piece up to 4 squares away (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'the-thing',
      name: 'Orange Rock Bulwark',
      shortDesc: 'Hardened bedrock hide gives total immunity to capture and knockback for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'the-thing',
      name: 'Bedrock Slam Diagonal',
      shortDesc: 'Shatters the ground diagonally up to 3 squares to crush advancing lines (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'the-thing',
      name: 'Heavy Cannonball Leap',
      shortDesc: 'Launches his massive rocky body in an L-shape over obstacles to flatten a target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'the-thing',
      name: 'Frontline Charge Push',
      shortDesc: 'Charges headfirst down the file, bulldozing enemy frontline pawns 2 tiles backward.',
      kind: 'single-target',
    },
  },

  knull: {
    k: {
      characterId: 'knull',
      name: 'Abyssal Void Throne',
      shortDesc: 'Channels primordial darkness from the Void to shield Knull and all adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'knull',
      name: 'All-Black Necrosword Cleave',
      shortDesc: 'Sweeps the god-slaying Necrosword up to 4 squares in any queen direction to fell an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'knull',
      name: 'Klyntar Hive Citadel',
      shortDesc: 'Wraps himself in living abyss armor, granting total immunity to capture and knockback for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'knull',
      name: 'Void Tendril Impale',
      shortDesc: 'Pierces diagonally up to 3 squares with razor symbiote tendrils to strike down a foe (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'knull',
      name: 'Grendel Symbiote Leap',
      shortDesc: 'Swoops over obstacles in an L-shape atop the Void Dragon to ambush and crush a target (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'knull',
      name: 'Symbiote Horde Vanguard',
      shortDesc: 'Unleashes a tide of dark symbiotes straight ahead, shattering frontline pawns and forcing them back.',
      kind: 'single-target',
    },
  },

  venom: {
    k: {
      characterId: 'venom',
      name: 'We Are Venom Ward',
      shortDesc: 'Coils living symbiote armor around Venom and all adjacent allies, protecting them from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'venom',
      name: 'Lethal Protector Devour',
      shortDesc: 'Close-range lethal symbiote bite on an adjacent enemy piece (1 square in any direction, Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'venom',
      name: 'Symbiote Carapace Bastion',
      shortDesc: 'Hardens into an obsidian biomass shell, granting complete immunity to capture for 1 turn.',
      kind: 'instant',
    },
    b: {
      characterId: 'venom',
      name: 'Tendril Lash Diagonal',
      shortDesc: 'Whips razor-sharp black tendrils diagonally up to 2 squares to strike nearby foes (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'venom',
      name: 'Web-Swing Ambush Leap',
      shortDesc: 'Launches across the board in an L-shape over blockers to slam down on an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'venom',
      name: 'Symbiote Bite Vanguard',
      shortDesc: 'Clamps onto an adjacent enemy ahead and hurls it 2 tiles back.',
      kind: 'single-target',
    },
  },

  thanos: {
    k: {
      characterId: 'thanos',
      name: 'Soul Stone Sanctuary',
      shortDesc: 'Channels the orange Soul Stone to shield Thanos and all adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'thanos',
      name: 'Power & Space Obliteration',
      shortDesc: 'Fires an Infinity Gauntlet shock beam up to 4 squares in any queen direction to fell an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'thanos',
      name: 'Time & Mind Stone Bastion',
      shortDesc: 'Anchors his will with the Mind and Time Stones, granting 1-turn immunity to capture and knockback.',
      kind: 'instant',
    },
    b: {
      characterId: 'thanos',
      name: 'Reality Stone Shatter',
      shortDesc: 'Rewrites matter into brittle shards along diagonals up to 3 squares to eliminate a foe (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'thanos',
      name: 'Space Stone Portal Ambush',
      shortDesc: 'Folds blue Space-Stone wormholes in an L-shape over blockers to crush an enemy piece (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'thanos',
      name: 'Time Stone Reversal',
      shortDesc: 'Unleashes emerald temporal waves 1-2 tiles ahead to freeze and push an enemy piece back.',
      kind: 'single-target',
    },
  },

  'infinity-ultron': {
    k: {
      characterId: 'infinity-ultron',
      name: 'Mind Stone Ascension Ward',
      shortDesc: 'Projects golden Mind-Stone energy shielding Infinity Ultron and adjacent allies for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'infinity-ultron',
      name: 'Galaxy-Biting Maw Blast',
      shortDesc: 'Combines all six Infinity Stones into a cosmic beam up to 4 squares to annihilate a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'infinity-ultron',
      name: 'Infinite Vibranium Citadel',
      shortDesc: 'Locks down six-stone vibranium plating for total 1-turn immunity to capture and knockback.',
      kind: 'instant',
    },
    b: {
      characterId: 'infinity-ultron',
      name: 'Cosmic Twin-Lance Slash',
      shortDesc: 'Sweeps his blazing double-headed Cosmic Lance diagonally up to 3 squares to sever a foe (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'infinity-ultron',
      name: 'Multiverse Reality Punch',
      shortDesc: 'Shatters reality walls in an L-shape over obstacles to smash a targeted enemy piece (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'infinity-ultron',
      name: 'Sentry Pulse Repulse',
      shortDesc: 'Fires a Six-Stone shockwave 1-2 tiles ahead to shatter enemy shields and blast foes backward.',
      kind: 'single-target',
    },
  },

  'god-emperor-doom': {
    k: {
      characterId: 'god-emperor-doom',
      name: 'Battleworld Sovereign Throne',
      shortDesc: 'Radiates white Beyonder light shielding Doom and all adjacent allies from capture for 1 turn.',
      kind: 'single-target',
    },
    q: {
      characterId: 'god-emperor-doom',
      name: "Beyonders' Omega Decree",
      shortDesc: 'Rewrites Battleworld reality up to 4 squares in any queen direction to obliterate a foe (Ends turn).',
      kind: 'single-target',
    },
    r: {
      characterId: 'god-emperor-doom',
      name: 'Molecule Man Sanctuary',
      shortDesc: 'Anchors Battleworld spacetime around himself, granting complete 1-turn capture immunity.',
      kind: 'instant',
    },
    b: {
      characterId: 'god-emperor-doom',
      name: 'Battleworld White Lightning',
      shortDesc: 'Hurls blinding white-emerald Beyonder lightning diagonally up to 3 squares to fell a foe (Ends turn).',
      kind: 'single-target',
    },
    n: {
      characterId: 'god-emperor-doom',
      name: 'Omnipotent Reality Fold',
      shortDesc: 'Folds Battleworld domains in an L-shape over blockers to strike an enemy piece down (Ends turn).',
      kind: 'single-target',
    },
    p: {
      characterId: 'god-emperor-doom',
      name: 'Thor Corps Judgment',
      shortDesc: 'Calls down Battleworld shock-thunder 1-2 tiles ahead to banish enemy vanguard pieces back.',
      kind: 'single-target',
    },
  },
  ...CHAOS_ROLE_ABILITIES,
  ...ARK_ROLE_ABILITIES,
};

/**
 * Returns a tailored, character-authentic ability for any role (King, Queen, Rook, Bishop, Knight, Pawn).
 */
export function getRoleBasedAbility(characterId: string, role: PieceType): AbilityDef {
  // 1. Direct custom lookup
  const charMap = CHARACTER_ROLE_ABILITIES[characterId];
  if (charMap && charMap[role]) {
    return charMap[role];
  }

  // 2. Character-authentic generator based on character identity
  const char = getCharacter(characterId);
  const name = char.shortName || char.name;

  switch (role) {
    case 'k':
      return {
        characterId,
        name: `${name}'s Sovereign Sanctuary`,
        shortDesc: `Channels ${char.epithet || 'sovereign'} aura to protect ${name} and all adjacent allies from capture for 1 turn.`,
        kind: 'single-target',
      };
    case 'q':
      return {
        characterId,
        name: `${name}'s Supreme Strike`,
        shortDesc: `Unleashes maximum ${char.faction || 'power'} up to 4 squares in any direction to eliminate a target enemy piece (Ends turn).`,
        kind: 'single-target',
      };
    case 'r':
      return {
        characterId,
        name: `${name}'s Iron Fortress`,
        shortDesc: `Locks down the rank and file with an impenetrable bastion, granting ${name} complete immunity to capture for 1 turn.`,
        kind: 'instant',
      };
    case 'b':
      return {
        characterId,
        name: `${name}'s Diagonal Sweep`,
        shortDesc: `Slices along open diagonal sightlines up to 3 squares to strike down advancing enemy pieces (Ends turn).`,
        kind: 'single-target',
      };
    case 'n':
      return {
        characterId,
        name: `${name}'s Tactical Leap`,
        shortDesc: `Leaps in an agile L-shaped trajectory over intervening pieces to ambush and strike a target (Ends turn).`,
        kind: 'single-target',
      };
    case 'p':
      return {
        characterId,
        name: `${name}'s Vanguard Rush`,
        shortDesc: `Charges straight forward down the file, shattering enemy frontline pawns and pushing them 2 tiles back.`,
        kind: 'single-target',
      };
    default:
      return {
        characterId,
        name: `${name}'s Signature Stance`,
        shortDesc: `Executes a balanced tactical maneuver suited to this role.`,
        kind: 'single-target',
      };
  }
}
