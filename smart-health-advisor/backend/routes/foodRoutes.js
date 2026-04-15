import express from 'express';
import { analyzeAndLogFood, getFoodHistory, getDashboardSummary } from '../controllers/foodController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/analyze', protect, upload.single('image'), analyzeAndLogFood);
router.get('/history', protect, getFoodHistory);
router.get('/dashboard', protect, getDashboardSummary);

export default router;
