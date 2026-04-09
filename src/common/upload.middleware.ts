// src/common/upload.middleware.ts
import multer from 'multer';

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
});