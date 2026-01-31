import { Request, Response } from 'express';
import User from '../models/User';

interface AuthRequest extends Request {
    user?: any;
}

export const getFavorites = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.user.id).populate('favorites');
        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }
        res.json(user.favorites);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const toggleFavorite = async (req: AuthRequest, res: Response): Promise<void> => {
    const { serviceId } = req.body;

    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            res.status(404).json({ message: 'User not found' });
            return;
        }

        const isFavorite = user.favorites.includes(serviceId);

        if (isFavorite) {
            user.favorites = user.favorites.filter((id) => id.toString() !== serviceId);
        } else {
            user.favorites.push(serviceId);
        }

        await user.save();

        // Return updated favorites list or just a status
        const updatedUser = await User.findById(req.user.id).populate('favorites');
        res.json(updatedUser ? updatedUser.favorites : []);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.user.id);
        if (user) {
            res.json({
                _id: user._id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol,
                favorites: user.favorites,
                profileImage: user.profileImage
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const updateUserProfile = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.user.id);

        if (user) {
            user.nombre = req.body.nombre || user.nombre;
            user.email = req.body.email || user.email;
            if (req.body.profileImage) {
                user.profileImage = req.body.profileImage;
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                nombre: updatedUser.nombre,
                email: updatedUser.email,
                rol: updatedUser.rol,
                favorites: updatedUser.favorites,
                profileImage: updatedUser.profileImage,
                token: req.headers.authorization?.split(' ')[1]
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getProviderProfile = async (req: Request, res: Response): Promise<void> => {
    try {
        const user = await User.findById(req.params.id);
        if (user && user.rol === 'PROVEEDOR') {
            const services = await import('../models/Service').then(mod => mod.default.find({ providerId: user._id as any }));

            res.json({
                _id: user._id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol,
                profileImage: user.profileImage,
                services
            });
        } else {
            res.status(404).json({ message: 'Provider not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
