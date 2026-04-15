import { Router, Request, Response, NextFunction } from 'express';
import { PlaylistController } from '../interfaces';
import { playlistService } from '../application';

/**
 * Playlist router — maps HTTP endpoints to controller methods.
 * Uses the singleton playlistService instance.
 */
const router = Router();
const controller = new PlaylistController(playlistService);

/** Input validator for POST /songs */
function validateSongBody(req: Request, res: Response, next: NextFunction): void {
  const { title, artist } = req.body;
  if (!title || !artist) {
    res.status(400).json({ success: false, message: 'Fields "title" and "artist" are required' });
    return;
  }
  next();
}

// POST /songs — position: "first" | "last" | number
router.post('/songs', validateSongBody, (req: Request, res: Response, next: NextFunction) => {
  const { position } = req.body;
  if (position === 'first') return controller.handleAddFirst(req, res, next);
  if (typeof position === 'number' || (position !== undefined && position !== 'last')) {
    return controller.handleAddAt(req, res, next);
  }
  return controller.handleAddLast(req, res, next);
});

router.delete('/songs/:id', controller.handleRemove);
router.get('/songs', controller.handleGetAll);
router.get('/songs/current', controller.handleCurrent);
router.post('/navigation/next', controller.handleNext);
router.post('/navigation/prev', controller.handlePrev);
router.post('/shuffle', controller.handleShuffle);

export default router;
