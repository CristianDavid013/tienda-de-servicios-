import { Request, Response } from 'express';
import Booking from '../models/Booking';
import Service, { IService } from '../models/Service'; // Import IService for typing

interface AuthRequest extends Request {
    user?: any;
}

import { sendEmail } from '../services/emailService';
import User from '../models/User';

export const createBooking = async (req: AuthRequest, res: Response): Promise<void> => {
    const { serviceId, fecha } = req.body;

    try {
        const booking = new Booking({
            clientId: req.user.id,
            serviceId,
            fecha
        });

        const createdBooking = await booking.save();

        // Notify Provider
        // Fetch service to get providerId, then fetch provider to get email
        const service = await Service.findById(serviceId).populate('providerId');
        if (service) {
            const provider = service.providerId as any; // Populated
            if (provider && provider.email) {
                await sendEmail({
                    to: provider.email,
                    subject: `Nueva Solicitud de Servicio: ${service.titulo}`,
                    html: `<p>Hola ${provider.nombre},</p><p>Tienes una nueva solicitud de reserva para <strong>${service.titulo}</strong>.</p><p>Por favor revisa tu dashboard para confirmarla.</p>`
                });
            }
        }

        res.status(201).json(createdBooking);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const getMyBookings = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        let bookings;
        if (req.user.rol === 'CLIENTE') {
            bookings = await Booking.find({ clientId: req.user.id }).populate('serviceId');
        } else {
            // Providers need to find bookings for their services
            // First find all services by this provider
            const services = await Service.find({ providerId: req.user.id });
            const serviceIds = services.map((s: IService) => s._id);
            // Then find bookings for those services
            bookings = await Booking.find({ serviceId: { $in: serviceIds } } as any)
                .populate('serviceId')
                .populate('clientId', 'nombre email');
        }
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const updateBookingStatus = async (req: AuthRequest, res: Response): Promise<void> => {
    const { estado } = req.body;

    // Check if provider owns the service of this booking is handled implicitly or check explicitly.
    // Ideally we should check if the user is the provider of the service in the booking.
    // For simplicity, we assume the frontend sends the right requests, but adding a check is better.

    try {
        const booking = await Booking.findById(req.params.id).populate('serviceId');

        if (!booking) {
            res.status(404).json({ message: 'Booking not found' });
            return;
        }

        const service = booking.serviceId as unknown as IService; // Type assertion

        if (req.user.rol !== 'PROVEEDOR' || service.providerId.toString() !== req.user.id) {
            res.status(403).json({ message: 'Not authorized to update this booking' });
            return;
        }

        booking.estado = estado;
        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

export const rescheduleBooking = async (req: AuthRequest, res: Response): Promise<void> => {
    const { fecha } = req.body;

    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            res.status(404).json({ message: 'Booking not found' });
            return;
        }

        if (booking.clientId.toString() !== req.user.id) {
            res.status(403).json({ message: 'Not authorized to reschedule this booking' });
            return;
        }

        // Optional: Check if status allows rescheduling (e.g. not cancelled or completed)
        booking.fecha = fecha;
        // Reset status to PENDING if it was confirmed? Or keep as is? 
        // Usually rescheduling requires re-confirmation.
        booking.estado = 'PENDIENTE';

        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
