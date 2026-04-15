/** DTO for creating a new song via the API. */
export interface CreateSongDTO {
  title: string;
  artist: string;
  album?: string;
  duration?: number;
  genre?: string;
  coverUrl?: string;
}

/** Standard API success response. */
export interface ApiSuccess<T = unknown> {
  success: true;
  data: T;
  message: string;
}

/** Standard API error response. */
export interface ApiError {
  success: false;
  message: string;
  error?: string;
}
