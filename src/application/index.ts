import { PlaylistService } from './PlaylistService';
import { Song } from '../domain';

// Singleton instance shared across the app
export const playlistService = new PlaylistService();

// Seed with 5 default songs on startup
const seedSongs: Parameters<typeof Song.create>[0][] = [
  { title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', duration: 354, genre: 'Rock', coverUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4d/Queen_A_Night_At_The_Opera.png' },
  { title: 'Hotel California', artist: 'Eagles', album: 'Hotel California', duration: 391, genre: 'Rock', coverUrl: 'https://upload.wikimedia.org/wikipedia/en/4/49/Hotelcalifornia.jpg' },
  { title: 'Billie Jean', artist: 'Michael Jackson', album: 'Thriller', duration: 294, genre: 'Pop', coverUrl: 'https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png' },
  { title: 'Smells Like Teen Spirit', artist: 'Nirvana', album: 'Nevermind', duration: 301, genre: 'Grunge', coverUrl: 'https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg' },
  { title: 'Lose Yourself', artist: 'Eminem', album: '8 Mile', duration: 326, genre: 'Hip-Hop', coverUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9b/Eminem_-_Lose_Yourself.jpg' },
];

for (const seed of seedSongs) {
  playlistService.addSongLast(seed);
}

export { PlaylistService } from './PlaylistService';
