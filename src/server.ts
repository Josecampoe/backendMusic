import 'dotenv/config';
import app from './app';
import { DEFAULT_PORT } from './shared/constants';

const port = Number(process.env.PORT) || DEFAULT_PORT;

app.listen(port, () => {
  console.log(`[server] Music Playlist API running on port ${port} (${process.env.NODE_ENV ?? 'development'})`);
});
