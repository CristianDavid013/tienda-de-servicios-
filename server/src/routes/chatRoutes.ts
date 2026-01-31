import express from 'express';
import { createChat, getMyChats, getChatById, sendMessage } from '../controllers/chatController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, createChat);
router.get('/', protect, getMyChats);
router.get('/:id', protect, getChatById);
router.post('/:id/messages', protect, sendMessage);

export default router;
