import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getServiceById } from '../services/serviceService';
import { createBooking } from '../services/bookingService';
import { getReviewsByService } from '../services/reviewService';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import ReviewsList from '../components/ReviewsList';
import { Calendar, CheckCircle, User } from 'lucide-react';

const ServiceDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const [service, setService] = useState<any>(null);
    const [reviews, setReviews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [bookingDate, setBookingDate] = useState('');
    const [bookingSuccess, setBookingSuccess] = useState(false);
    const [error, setError] = useState('');
    const { user } = useAuth();
    const isAuthenticated = !!user;
    const navigate = useNavigate();

    useEffect(() => {
        const fetchService = async () => {
            try {
                if (id) {
                    const data = await getServiceById(id);
                    setService(data);
                    const reviewsData = await getReviewsByService(id);
                    setReviews(reviewsData);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchService();
    }, [id]);

    const handleBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            await createBooking({ serviceId: id, fecha: bookingDate });
            setBookingSuccess(true);
            setBookingDate('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al realizar la reserva');
        }
    };

    if (loading) return <Layout><div className="text-center py-10">Cargando...</div></Layout>;
    if (!service) return <Layout><div className="text-center py-10">Servicio no encontrado</div></Layout>;

    return (
        <Layout>
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-2/3 p-8">
                    <div className="flex justify-between items-start mb-4">
                        <h1 className="text-3xl font-bold text-gray-900">{service.titulo}</h1>
                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                            {service.categoria}
                        </span>
                    </div>

                    <div className="flex items-center text-gray-600 mb-6">
                        <User className="h-5 w-5 mr-2" />
                        <span className="text-lg">Ofrecido por: <span className="font-semibold">{service.providerId?.nombre}</span></span>
                    </div>

                    <div className="prose max-w-none text-gray-700 mb-8">
                        <h3 className="text-xl font-semibold mb-2">About This Gig</h3>
                        <p className="whitespace-pre-line">{service.descripcion}</p>
                    </div>

                    <ReviewsList reviews={reviews} />
                </div>

                <div className="md:w-1/3 bg-gray-50 p-8 border-l border-gray-100">
                    <div className="text-3xl font-bold text-gray-900 mb-6">${service.precio}</div>

                    {bookingSuccess ? (
                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4 flex items-center">
                            <CheckCircle className="h-5 w-5 mr-2" />
                            <div>
                                <strong className="font-bold">¡Reserva Enviada!</strong>
                                <span className="block sm:inline"> Tu solicitud está pendiente de aprobación.</span>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleBooking} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Reserva</label>
                                <div className="relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="date"
                                        required
                                        value={bookingDate}
                                        onChange={(e) => setBookingDate(e.target.value)}
                                        className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                                    />
                                </div>
                            </div>

                            {error && <div className="text-red-600 text-sm">{error}</div>}

                            <button
                                type="submit"
                                disabled={!isAuthenticated && false} // Just to show the button active style, logic handled in handler
                                className="w-full bg-green-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
                            >
                                {isAuthenticated ? 'Solicitar Reserva' : 'Inicia sesión para reservar'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default ServiceDetailPage;
