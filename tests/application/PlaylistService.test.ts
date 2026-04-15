import { PlaylistService } from '../../src/application/PlaylistService';

describe('PlaylistService', () => {
  let service: PlaylistService;

  beforeEach(() => {
    service = new PlaylistService();
  });

  it('addSongLast adds a song and returns it with an id', () => {
    const song = service.addSongLast({ title: 'Track 1', artist: 'Artist A' });
    expect(song.id).toBeDefined();
    expect(song.title).toBe('Track 1');
  });

  it('addSongFirst prepends a song', () => {
    service.addSongLast({ title: 'Track 2', artist: 'B' });
    service.addSongFirst({ title: 'Track 1', artist: 'A' });
    const all = service.getAllSongs();
    expect(all[0].title).toBe('Track 1');
    expect(all[1].title).toBe('Track 2');
  });

  it('addSongAt inserts at the correct position', () => {
    service.addSongLast({ title: 'Track 1', artist: 'A' });
    service.addSongLast({ title: 'Track 3', artist: 'C' });
    service.addSongAt(1, { title: 'Track 2', artist: 'B' });
    const all = service.getAllSongs();
    expect(all[1].title).toBe('Track 2');
  });

  it('getAllSongs returns all songs in order', () => {
    service.addSongLast({ title: 'T1', artist: 'A' });
    service.addSongLast({ title: 'T2', artist: 'B' });
    expect(service.getAllSongs()).toHaveLength(2);
    expect(service.getPlaylistSize()).toBe(2);
  });

  it('removeSong removes by id', () => {
    const song = service.addSongLast({ title: 'Track 1', artist: 'A' });
    expect(service.removeSong(song.id)).toBe(true);
    expect(service.getPlaylistSize()).toBe(0);
  });

  it('removeSong returns false for unknown id', () => {
    expect(service.removeSong('non-existent-id')).toBe(false);
  });

  it('nextSong moves to the next song', () => {
    service.addSongLast({ title: 'T1', artist: 'A' });
    service.addSongLast({ title: 'T2', artist: 'B' });
    const next = service.nextSong();
    expect(next?.title).toBe('T2');
  });

  it('previousSong moves to the previous song', () => {
    service.addSongLast({ title: 'T1', artist: 'A' });
    service.addSongLast({ title: 'T2', artist: 'B' });
    service.nextSong();
    expect(service.previousSong()?.title).toBe('T1');
  });

  it('getCurrentSong returns the current song', () => {
    service.addSongLast({ title: 'T1', artist: 'A' });
    expect(service.getCurrentSong()?.title).toBe('T1');
  });

  it('repeatCurrent returns the same song twice', () => {
    service.addSongLast({ title: 'T1', artist: 'A' });
    const first = service.repeatCurrent();
    const second = service.repeatCurrent();
    expect(first?.id).toBe(second?.id);
  });

  it('shufflePlaylist changes order (probabilistic)', () => {
    for (let i = 1; i <= 10; i++) {
      service.addSongLast({ title: `Track ${i}`, artist: 'A' });
    }
    const before = service.getAllSongs().map(s => s.title);
    service.shufflePlaylist();
    const after = service.getAllSongs().map(s => s.title);
    // Same songs, possibly different order
    expect(after).toHaveLength(before.length);
    expect(after.sort()).toEqual(before.sort());
  });

  it('validate throws on missing title', () => {
    expect(() => service.addSongLast({ title: '', artist: 'A' })).toThrow('Song title is required');
  });
});
