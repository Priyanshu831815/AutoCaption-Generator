import express from 'express';
import multer from 'multer';
import { generateCaption, getHistory, deleteHistory } from '../controller/captionController.js';

const router = express.Router();

// Memory storage for capturing files in RAM
const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

router.post('/generate-caption', upload.single('media'), generateCaption);
router.get('/history', getHistory);
router.delete('/history/:id', deleteHistory);

export default router;