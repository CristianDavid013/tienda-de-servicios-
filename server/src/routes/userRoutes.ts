import express from 'express';
import { getFavorites, toggleFavorite, getUserProfile, updateUserProfile, getProviderProfile } from '../controllers/userController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.get('/provider/:id', getProviderProfile); // Public route
router.get('/favorites', protect, getFavorites);
router.post('/favorites', protect, toggleFavorite);

export default router;
