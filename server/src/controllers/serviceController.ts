import { Request, Response } from 'express';
import Service from '../models/Service';

interface AuthRequest extends Request {
    user?: any;
}

export const getServices = async (req: Request, res: Response): Promise<void> => {
    try {
        const services = await Service.find().populate('providerId', 'nombre email');
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getServiceById = async (req: Request, res: Response): Promise<void> => {
    try {
        const service = await Service.findById(req.params.id).populate('providerId', 'nombre email');
        if (service) {
            res.json(service);
        } else {
            res.status(404).json({ message: 'Service not found' });
        }
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const createService = async (req: AuthRequest, res: Response): Promise<void> => {
    const { titulo, descripcion, precio, categoria } = req.body;

    if (req.user.rol !== 'PROVEEDOR') {
        res.status(403).json({ message: 'Only providers can create services' });
        return;
    }

    try {
        const service = new Service({
            titulo,
            descripcion,
            precio,
            categoria,
            providerId: req.user.id
        });

        const createdService = await service.save();
        res.status(201).json(createdService);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getMyServices = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const services = await Service.find({ providerId: req.user.id });
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
