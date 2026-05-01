import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import {
  uploadImage,
  listImages,
  getImage,
  deleteImage,
} from '../controllers/imageController.js';

const router = Router();

router.post('/', upload.single('image'), uploadImage);
router.get('/', listImages);
router.get('/:id', getImage);
router.delete('/:id', deleteImage);

export default router;
