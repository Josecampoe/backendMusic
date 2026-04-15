import { DoublyLinkedList, Song } from '../domain';
import { CreateSongDTO } from '../shared/types';

/**
 * PlaylistService — business logic layer.
 * Manages the DLL-backed in-memory playlist.
 */
export class PlaylistService {
  private playlist = new DoublyLinkedList<Song>();

  addSongFirst(dto: CreateSongDTO): Song {
    const song = Song.create(dto);
    this.playlist.addFirst(song);
    return song;
  }

  addSongLast(dto: CreateSongDTO): Song {
    const song = Song.create(dto);
    this.playlist.addLast(song);
    return song;
  }

  addSongAt(index: number, dto: CreateSongDTO): Song {
    const song = Song.create(dto);
    this.playlist.addAt(index, song);
    return song;
  }

  removeSong(id: string): boolean {
    return this.playlist.removeById(id);
  }

  nextSong(): Song | null {
    return this.playlist.next();
  }

  previousSong(): Song | null {
    return this.playlist.prev();
  }

  getCurrentSong(): Song | null {
    return this.playlist.getCurrent();
  }

  getAllSongs(): Song[] {
    return this.playlist.getAll();
  }

  getPlaylistSize(): number {
    return this.playlist.getSize();
  }

  /** Fisher-Yates shuffle — randomizes node order in the list. */
  shufflePlaylist(): void {
    const items = this.playlist.toArray();
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    this.playlist.rebuildFromArray(items);
  }

  repeatCurrent(): Song | null {
    return this.playlist.getCurrent();
  }
}
