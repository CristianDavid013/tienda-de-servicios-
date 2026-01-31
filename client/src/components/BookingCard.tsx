import { useState } from 'react';
import { Calendar, User, Check, X, MessageCircle } from 'lucide-react';
import { updateBookingStatus, updateBooking } from '../services/bookingService';

interface BookingCardProps {
    booking: any;
    userRole: string;
    onUpdate: () => void;
    onContact: (recipientId: string) => void;
}

const BookingCard = ({ booking, userRole, onUpdate, onContact }: BookingCardProps) => {
    const [isRescheduling, setIsRescheduling] = useState(false);
    const [newDate, setNewDate] = useState(booking.fecha ? new Date(booking.fecha).toISOString().split('T')[0] : '');

    const handleStatusUpdate = async (newStatus: string) => {
        try {
            await updateBookingStatus(booking._id, newStatus);
            onUpdate();
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const handleReschedule = async () => {
        try {
            await updateBooking(booking._id, { fecha: newDate });
            setIsRescheduling(false);
            onUpdate();
        } catch (error) {
            console.error('Error rescheduling:', error);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'CONFIRMADA': return 'bg-green-100 text-green-800';
            case 'RECHAZADA': return 'bg-red-100 text-red-800';
            default: return 'bg-yellow-100 text-yellow-800';
        }
    };

    return (
        <li className="p-6 hover:bg-gray-50 transition border-b last:border-b-0 border-gray-100">
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-medium text-green-600 truncate">
                            {booking.serviceId?.titulo || 'Servicio Eliminado'}
                        </h3>
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.estado)}`}>
                            {booking.estado}
                        </span>
                    </div>

                    <div className="mt-2 text-sm text-gray-500 flex flex-col sm:flex-row gap-4">
                        <div className="flex items-center">
                            <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                            {isRescheduling ? (
                                <input
                                    type="date"
                                    value={newDate}
                                    onChange={(e) => setNewDate(e.target.value)}
                                    className="border rounded px-2 py-1 text-sm"
                                />
                            ) : (
                                <span>{new Date(booking.fecha).toLocaleDateString()}</span>
                            )}
                        </div>
                        {userRole === 'PROVEEDOR' && (
                            <div className="flex items-center">
                                <User className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                <span className="font-medium mr-1">Cliente:</span> {booking.clientId?.nombre} ({booking.clientId?.email})
                            </div>
                        )}
                        {userRole === 'CLIENTE' && (
                            <div className="flex items-center">
                                <User className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                <span className="font-medium mr-1">Proveedor:</span> {booking.serviceId?.providerId?.nombre || 'Desconocido'}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex-shrink-0 flex gap-2">
                    {userRole === 'PROVEEDOR' && booking.estado === 'PENDIENTE' && (
                        <>
                            <button
                                onClick={() => handleStatusUpdate('CONFIRMADA')}
                                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none transition"
                            >
                                <Check className="h-4 w-4 mr-1" /> Aceptar
                            </button>
                            <button
                                onClick={() => handleStatusUpdate('RECHAZADA')}
                                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none transition"
                            >
                                <X className="h-4 w-4 mr-1" /> Rechazar
                            </button>
                        </>
                    )}

                    {userRole === 'CLIENTE' && booking.estado !== 'RECHAZADA' && (
                        <>
                            {isRescheduling ? (
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleReschedule}
                                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none transition"
                                    >
                                        Guardar
                                    </button>
                                    <button
                                        onClick={() => setIsRescheduling(false)}
                                        className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition"
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setIsRescheduling(true)}
                                    className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition"
                                >
                                    Reagendar
                                </button>
                            )}
                        </>
                    )}

                    {/* Contact Button for both roles */}
                    <button
                        onClick={() => {
                            // Determine recipient: if I am client, contact provider (via serviceId.providerId)
                            // if I am provider, contact client (via clientId)
                            const recipientId = userRole === 'CLIENTE' ? booking.serviceId?.providerId?._id : booking.clientId?._id;
                            if (recipientId) {
                                // We need navigate. Since BookingCard is a component, we can use useNavigate.
                                // But we didn't import it. We need to import it.
                                // Instead of full navigate here, maybe pass a handler? 
                                // Or simpler: window.location.href (bad for SPA).
                                // Let's try to emit an event or just use link if simple.
                                // Ideally we use `useNavigate` hook.
                                onContact(recipientId);
                            }
                        }}
                        className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition"
                    >
                        <MessageCircle className="h-4 w-4 mr-1" />
                        Chat
                    </button>
                </div>
            </div>
        </li>
    );
};

export default BookingCard;
