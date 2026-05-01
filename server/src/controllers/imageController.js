import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Image from '../models/Image.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', '..', 'uploads');

const buildUrl = (req, fileName) =>
  `${req.protocol}://${req.get('host')}/uploads/${fileName}`;

export const uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const image = await Image.create({
      originalName: req.file.originalname,
      fileName: req.file.filename,
      mimeType: req.file.mimetype,
      size: req.file.size,
      url: buildUrl(req, req.file.filename),
    });
    res.status(201).json(image);
  } catch (err) {
    next(err);
  }
};

export const listImages = async (_req, res, next) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    next(err);
  }
};

export const getImage = async (req, res, next) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return res.status(404).json({ message: 'Image not found' });
    res.json(image);
  } catch (err) {
    next(err);
  }
};

export const deleteImage = async (req, res, next) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) return res.status(404).json({ message: 'Image not found' });

    const filePath = path.join(uploadDir, image.fileName);
    fs.promises.unlink(filePath).catch(() => {});
    await image.deleteOne();
    res.json({ message: 'Image deleted', id: image._id });
  } catch (err) {
    next(err);
  }
};
