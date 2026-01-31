import express from 'express';
import { createReview, getReviewsByService } from '../controllers/reviewController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, createReview);
router.get('/:serviceId', getReviewsByService);

export default router;
