import express from 'express';
import { getServices, createService, getServiceById, getMyServices } from '../controllers/serviceController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getServices);
router.get('/:id', getServiceById);
router.get('/my-services', protect, getMyServices);
router.post('/', protect, createService);

export default router;
