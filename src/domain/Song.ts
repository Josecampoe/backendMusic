import { v4 as uuidv4 } from 'uuid';

/**
 * Song entity — represents a single track in the playlist.
 */
export class Song {
  public readonly id: string;

  constructor(
    public title: string,
    public artist: string,
    public album: string,
    public duration: number, // seconds
    public genre: string,
    public coverUrl?: string,
    id?: string
  ) {
    this.id = id ?? uuidv4();
  }

  /** Throws if required fields are missing or invalid. */
  validate(): void {
    if (!this.title?.trim()) throw new Error('Song title is required');
    if (!this.artist?.trim()) throw new Error('Song artist is required');
    if (typeof this.duration !== 'number' || this.duration < 0)
      throw new Error('Song duration must be a non-negative number');
  }

  /** Returns duration as mm:ss string. */
  getDurationFormatted(): string {
    const mins = Math.floor(this.duration / 60);
    const secs = this.duration % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      artist: this.artist,
      album: this.album,
      duration: this.duration,
      durationFormatted: this.getDurationFormatted(),
      genre: this.genre,
      coverUrl: this.coverUrl ?? null,
    };
  }

  /** Factory — creates and validates a Song from raw data. */
  static create(data: {
    title: string;
    artist: string;
    album?: string;
    duration?: number;
    genre?: string;
    coverUrl?: string;
  }): Song {
    const song = new Song(
      data.title,
      data.artist,
      data.album ?? '',
      data.duration ?? 0,
      data.genre ?? '',
      data.coverUrl
    );
    song.validate();
    return song;
  }
}
