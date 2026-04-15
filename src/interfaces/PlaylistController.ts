import { Request, Response, NextFunction } from 'express';
import { PlaylistService } from '../application';

/**
 * PlaylistController — HTTP handler layer.
 * Delegates all business logic to PlaylistService via dependency injection.
 */
export class PlaylistController {
  constructor(private readonly service: PlaylistService) {}

  handleAddFirst = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const song = this.service.addSongFirst(req.body);
      res.status(201).json({ success: true, data: song.toJSON(), message: 'Song added at the beginning' });
    } catch (err) { next(err); }
  };

  handleAddLast = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const song = this.service.addSongLast(req.body);
      res.status(201).json({ success: true, data: song.toJSON(), message: 'Song added at the end' });
    } catch (err) { next(err); }
  };

  handleAddAt = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const { position, ...dto } = req.body;
      const song = this.service.addSongAt(Number(position), dto);
      res.status(201).json({ success: true, data: song.toJSON(), message: `Song added at position ${position}` });
    } catch (err) { next(err); }
  };

  handleRemove = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const removed = this.service.removeSong(req.params.id);
      if (!removed) {
        res.status(404).json({ success: false, message: 'Song not found' });
        return;
      }
      res.json({ success: true, data: null, message: 'Song removed' });
    } catch (err) { next(err); }
  };

  handleNext = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      const song = this.service.nextSong();
      res.json({ success: true, data: song?.toJSON() ?? null, message: song ? 'Moved to next song' : 'Already at the last song' });
    } catch (err) { next(err); }
  };

  handlePrev = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      const song = this.service.previousSong();
      res.json({ success: true, data: song?.toJSON() ?? null, message: song ? 'Moved to previous song' : 'Already at the first song' });
    } catch (err) { next(err); }
  };

  handleCurrent = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      const song = this.service.getCurrentSong();
      res.json({ success: true, data: song?.toJSON() ?? null, message: song ? 'Current song retrieved' : 'Playlist is empty' });
    } catch (err) { next(err); }
  };

  handleGetAll = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      const songs = this.service.getAllSongs().map(s => s.toJSON());
      res.json({ success: true, data: songs, message: `${songs.length} song(s) in playlist` });
    } catch (err) { next(err); }
  };

  handleShuffle = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      this.service.shufflePlaylist();
      const songs = this.service.getAllSongs().map(s => s.toJSON());
      res.json({ success: true, data: songs, message: 'Playlist shuffled' });
    } catch (err) { next(err); }
  };
}
