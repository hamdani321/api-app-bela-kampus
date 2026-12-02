import { diskStorage } from 'multer';
import { extname } from 'path';
import { randomUUID } from 'crypto';

export const uploadOptions = {
  storage: diskStorage({
    destination: './storage/file',

    filename: (req, file: Express.Multer.File, callback) => {
      const filename = `${randomUUID()}${extname(file.originalname)}`;
      callback(null, filename);
    },
  }),

  limits: {
    fileSize: 2 * 1024 * 1024, // 2 MB per file
    files: 10, // Maksimal 10 file
  },

  fileFilter: (req: any, file: any, callback: any) => {
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedMimeTypes.includes(file.mimetype)) {
      return callback(new Error('Format file tidak didukung'), false);
    }

    callback(null, true);
  },
};
