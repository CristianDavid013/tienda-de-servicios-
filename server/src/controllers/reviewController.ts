import { Request, Response } from 'express';
import Review from '../models/Review';

interface AuthRequest extends Request {
    user?: any;
}

export const createReview = async (req: AuthRequest, res: Response): Promise<void> => {
    const { serviceId, rating, comment } = req.body;

    if (!req.user) {
        res.status(401).json({ message: 'User not authenticated' });
        return;
    }

    try {
        const review = new Review({
            serviceId,
            userId: req.user.id,
            rating,
            comment
        });

        const createdReview = await review.save();
        res.status(201).json(createdReview);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getReviewsByService = async (req: Request, res: Response): Promise<void> => {
    try {
        const reviews = await Review.find({ serviceId: req.params.serviceId as any })
            .populate('userId', 'nombre')
            .sort({ createdAt: -1 });
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
