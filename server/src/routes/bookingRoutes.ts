import express from 'express';
import { createBooking, getMyBookings, updateBookingStatus, rescheduleBooking } from '../controllers/bookingController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.patch('/:id/status', protect, updateBookingStatus);
router.put('/:id', protect, rescheduleBooking);

export default router;
