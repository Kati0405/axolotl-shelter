export const pages = ['Home', 'Volonteer', 'Stories', 'Contact Us'];
export const submenu = ['Blog', 'Podcast'];

export enum AxolotlColor {
  LEUCISTIC = 'leucistic',
  ALBINO = 'albino',
  GOLDEN = 'golden',
  MELANOID = 'melanoid',
  WILD = 'wild',
  COPPER = 'copper',
  MOSAIC = 'mosaic',
  CHIMERA = 'chimera',
}

export enum AxolotlStatus {
  AVAILABLE,
  RESERVED,
  ADOPTED
}

export const itemData = [
  {
    id: 1,
    img: '/images/lotl-1.jpg',
    name: 'Pinky',
    age: '1.5 years',
    mood: 'Soft menace',
    color: AxolotlColor.LEUCISTIC,
    favoriteSnack: 'Pellets & drama',
    regenSkill: '9/10',
    description: 'Demands attention, tolerates humans, loves bubbles.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 2,
    img: '/images/lotl-2.jpg',
    name: 'Qiqi',
    age: '2 years',
    mood: 'Mildly confused',
    color: AxolotlColor.LEUCISTIC,
    favoriteSnack: 'Worms',
    regenSkill: '10/10',
    description:
      'Local legend. Professional wiggle artist. Too dumb to evolve, too cute to ignore.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 3,
    img: '/images/lotl-3.jpg',
    name: 'Athena',
    age: '0.8 years',
    mood: 'Judgmental silence',
    favoriteSnack: 'Anything she can steal',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '7/10',
    description:
      'Stares at you like she knows your browser history. Refuses to swim properly. Might be plotting something.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 4,
    img: '/images/lotl-4.jpg',
    name: 'Amber',
    age: '1.2 years',
    mood: 'Chaotically cheerful',
    favoriteSnack: 'Freeze-dried smugness',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '8/10',
    description:
      'Bubbles enthusiast. Will bite your finger gently for no reason and then act offended about it.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 5,
    img: '/images/lotl-5.jpg',
    name: 'Leah',
    age: '1.9 years',
    mood: 'Detached but curious',
    favoriteSnack: 'Baby shrimp and attention',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '9/10',
    description:
      'Pretends she doesn’t see you, then swims straight into a wall. A mystery wrapped in wet gelatin.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 6,
    img: '/images/lotl-6.jpg',
    name: 'Finn',
    age: '1.4 years',
    mood: 'Enthusiastically clueless',
    favoriteSnack: 'Wiggly things (all of them)',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '10/10',
    description:
      'Thinks every movement is food. Probably thinks YOU are food. Has the spirit of a confused balloon.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 7,
    img: '/images/lotl-7.png',
    name: 'Fluffy',
    age: '3 years',
    mood: 'Sassy elegance',
    favoriteSnack: 'Hand-fed worms (peasants not allowed)',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '6/10',
    description:
      'Acts like royalty, swims like laundry in a washing machine. Will absolutely judge your outfit.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 8,
    img: '/images/lotl-8.png',
    name: 'RedNeck',
    age: '2.6 years',
    mood: 'Up to no good',
    favoriteSnack: 'Whatever he’s not supposed to eat',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '11/10',
    description:
      'This one has crimes in his eyes. Regrows limbs suspiciously fast. Escaped three tanks already.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 9,
    img: '/images/lotl-9.png',
    name: 'Carol',
    age: '4 months',
    mood: 'Perpetually startled',
    favoriteSnack: 'Micro-worms and drama',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '8/10',
    description:
      'Jumps at her own shadow. Will panic-swim into the glass, then pretend nothing happened.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 10,
    img: '/images/lotl-10.png',
    name: 'Bambi',
    age: '1.1 years',
    mood: 'Soft baby chaos',
    favoriteSnack: 'Brine shrimp and compliments',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '9/10',
    description:
      'Looks sweet, acts like a caffeinated jellybean. Cannot swim in a straight line to save her life.',
    status: AxolotlStatus.AVAILABLE,
  },
  {
    id: 11,
    img: '/images/lotl-11.jpg',
    name: 'Cucumber',
    age: '2.3 years',
    mood: 'Zen and slimy',
    favoriteSnack: 'Anything green (not supposed to eat it)',
    color: AxolotlColor.LEUCISTIC,
    regenSkill: '10/10',
    description:
      'Calm. Peaceful. Suspiciously chill. Scientists think she might actually be meditating.',
    status: AxolotlStatus.AVAILABLE,
  },
];
