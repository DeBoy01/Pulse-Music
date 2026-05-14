export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
  plays: string;
}

export interface FeaturedArtist {
  name: string;
  genre: string;
  tagline: string;
  heroImage: string;
  followers: string;
  newRelease: string;
}

export const FEATURED_ARTIST: FeaturedArtist = {
  name: 'Luna Vega',
  genre: 'Electronic · Alt-Pop',
  tagline: 'New Album Out Now',
  heroImage:
    'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1600',
  followers: '28.5M',
  newRelease: 'Electric Horizons',
};

export const NEW_RELEASES: Song[] = [
  {
    id: '1',
    title: 'Neon Lights',
    artist: 'Luna Vega',
    album: 'Electric Horizons',
    duration: '3:42',
    cover:
      'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '12.4M',
  },
  {
    id: '2',
    title: 'Midnight Drive',
    artist: 'Caden Ross',
    album: 'Chrome City',
    duration: '4:15',
    cover:
      'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '9.1M',
  },
  {
    id: '3',
    title: 'Pulse',
    artist: 'Sable Echo',
    album: 'Dark Matter',
    duration: '3:58',
    cover:
      'https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '7.3M',
  },
  {
    id: '4',
    title: 'Starfall',
    artist: 'Nova Flux',
    album: 'Cosmic Static',
    duration: '5:02',
    cover:
      'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '15.2M',
  },
  {
    id: '5',
    title: 'Undercurrent',
    artist: 'Remy Laine',
    album: 'Depth Zero',
    duration: '3:29',
    cover:
      'https://images.pexels.com/photos/953457/pexels-photo-953457.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '5.8M',
  },
  {
    id: '6',
    title: 'Glass Heart',
    artist: 'Luna Vega',
    album: 'Electric Horizons',
    duration: '4:07',
    cover:
      'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '11.0M',
  },
  {
    id: '7',
    title: 'Voltage',
    artist: 'Caden Ross',
    album: 'Chrome City',
    duration: '3:51',
    cover:
      'https://images.pexels.com/photos/3756766/pexels-photo-3756766.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '6.5M',
  },
  {
    id: '8',
    title: 'Afterglow',
    artist: 'Sable Echo',
    album: 'Dark Matter',
    duration: '4:33',
    cover:
      'https://images.pexels.com/photos/1021876/pexels-photo-1021876.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '8.7M',
  },
  {
    id: '9',
    title: 'Zero Gravity',
    artist: 'Nova Flux',
    album: 'Cosmic Static',
    duration: '3:19',
    cover:
      'https://images.pexels.com/photos/1679618/pexels-photo-1679618.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '13.9M',
  },
  {
    id: '10',
    title: 'Phantom Signal',
    artist: 'Remy Laine',
    album: 'Depth Zero',
    duration: '4:48',
    cover:
      'https://images.pexels.com/photos/210766/pexels-photo-210766.jpeg?auto=compress&cs=tinysrgb&w=400',
    plays: '4.2M',
  },
];

export const TRENDING_SONGS: Song[] = NEW_RELEASES.slice(0, 5);
