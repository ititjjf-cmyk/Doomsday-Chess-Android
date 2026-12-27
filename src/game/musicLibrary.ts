export type MusicPlayMode = 'repeat' | 'once' | 'auto';
export type MusicMixLevel = 'faint' | 'normal';

export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  src: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'dark-jharxech',
    title: 'Dark Jharxech',
    subtitle: 'Phonk Remix',
    duration: '0:44',
    src: '/assets/music/track_1_dark_jharxech.mp3',
  },
  {
    id: 'no-avail',
    title: 'No Avail',
    subtitle: 'Yeat · Vital Remix',
    duration: '0:56',
    src: '/assets/music/track_2_no_avail.mp3',
  },
  {
    id: 'clutch-anthem',
    title: 'Clutch Anthem',
    subtitle: 'Maverick Edit',
    duration: '2:21',
    src: '/assets/music/track_3_clutch_anthem.mp3',
  },
  {
    id: 'struct-slowed',
    title: 'STRUCT (Slowed)',
    subtitle: 'UdieNnx',
    duration: '0:45',
    src: '/assets/music/track_4_struct_slowed.mp3',
  },
  {
    id: 'wat-it-feel-lyke',
    title: 'Wat It Feel Lyke',
    subtitle: 'Yeat · Slowed',
    duration: '1:01',
    src: '/assets/music/track_5_wat_it_feel_lyke.mp3',
  },
  {
    id: 'ten-rings-battle',
    title: 'Ten Rings Battle',
    subtitle: 'Shang-Chi Edit',
    duration: '0:31',
    src: '/assets/music/track_6_ten_rings_battle.mp3',
  },
];

export const DEFAULT_MUSIC_TRACK_ID = MUSIC_TRACKS[0].id;
export const DEFAULT_MUSIC_PLAY_MODE: MusicPlayMode = 'auto';
export const DEFAULT_MUSIC_MIX_LEVEL: MusicMixLevel = 'faint';
export const DEFAULT_MUSIC_VOLUME = 0.45;
export const FAINT_MUSIC_MULTIPLIER = 0.25;

export function getMusicTrackById(id: string): MusicTrack {
  return MUSIC_TRACKS.find((t) => t.id === id) ?? MUSIC_TRACKS[0];
}

export function getNextMusicTrackId(currentId: string): string {
  const idx = MUSIC_TRACKS.findIndex((t) => t.id === currentId);
  if (idx === -1) return MUSIC_TRACKS[0].id;
  return MUSIC_TRACKS[(idx + 1) % MUSIC_TRACKS.length].id;
}
