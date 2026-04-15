import express from 'express';
import { getHealthProfile, updateHealthProfile } from '../controllers/healthController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/profile')
  .get(protect, getHealthProfile)
  .put(protect, updateHealthProfile);

export default router;
