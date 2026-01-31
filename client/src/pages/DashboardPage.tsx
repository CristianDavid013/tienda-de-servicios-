import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyBookings, updateBookingStatus } from '../services/bookingService';
import { getMyServices } from '../services/serviceService';
import { getProfile, updateProfile } from '../services/authService';
import { uploadImage } from '../services/serviceService';
import { createChat } from '../services/chatService';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/Layout';
import BookingCard from '../components/BookingCard';
import { User, Mail, Camera, Star } from 'lucide-react';

const DashboardPage = () => {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState<any[]>([]);
    const [myServices, setMyServices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [profile, setProfile] = useState<any>(null);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const { user } = useAuth();

    // Profile State
    const [nombre, setNombre] = useState('');
    const [profileImage, setProfileImage] = useState<File | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const profileData = await getProfile();
            setProfile(profileData);
            setNombre(profileData.nombre || '');

            if (user?.rol === 'CLIENTE') {
                const bookingsData = await getMyBookings();
                setBookings(bookingsData);
            } else if (user?.rol === 'PROVEEDOR') {
                const bookingsData = await getMyBookings();
                setBookings(bookingsData);
                const servicesData = await getMyServices();
                setMyServices(servicesData);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [user?.rol]);

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            let imageUrl = profile.profileImage;
            if (profileImage) {
                const uploadRes = await uploadImage(profileImage);
                imageUrl = uploadRes.filePath;
            }

            const updatedUser = await updateProfile({
                nombre,
                profileImage: imageUrl
            });
            setProfile(updatedUser);
            setIsEditingProfile(false);
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    const handleContact = async (recipientId: string) => {
        try {
            const chat = await createChat(recipientId);
            navigate(`/messages?chatId=${chat._id}`);
        } catch (error) {
            console.error('Error creating chat:', error);
        }
    };

    const baseURL = "http://localhost:5000";

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Profile Section */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-8 flex flex-col md:flex-row items-center md:items-start gap-8">
                    <div className="relative group">
                        <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-green-50 bg-gray-100 flex items-center justify-center">
                            {profile?.profileImage ? (
                                <img
                                    src={`${baseURL}${profile.profileImage}`}
                                    alt="Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User className="h-12 w-12 text-gray-400" />
                            )}
                        </div>
                        {isEditingProfile && (
                            <label className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full cursor-pointer hover:bg-green-700 transition shadow-lg">
                                <Camera className="h-4 w-4" />
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => setProfileImage(e.target.files ? e.target.files[0] : null)}
                                />
                            </label>
                        )}
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        {isEditingProfile ? (
                            <form onSubmit={handleProfileUpdate} className="max-w-md">
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                                    <input
                                        type="text"
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        className="w-full border rounded px-3 py-2"
                                    />
                                </div>
                                <div className="flex gap-2 justify-center md:justify-start">
                                    <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition">Guardar</button>
                                    <button type="button" onClick={() => setIsEditingProfile(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded text-sm hover:bg-gray-300 transition">Cancelar</button>
                                </div>
                            </form>
                        ) : (
                            <>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile?.nombre || user?.nombre}</h1>
                                <div className="flex items-center justify-center md:justify-start text-gray-500 mb-4">
                                    <Mail className="h-4 w-4 mr-2" />
                                    {profile?.email || user?.email}
                                </div>
                                <button
                                    onClick={() => setIsEditingProfile(true)}
                                    className="text-green-600 font-medium hover:text-green-700 text-sm border border-green-200 px-4 py-1.5 rounded-full hover:bg-green-50 transition"
                                >
                                    Editar Perfil
                                </button>
                            </>
                        )}
                    </div>

                    <div className="text-right">
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {user?.rol}
                        </div>
                    </div>
                </div>

                {/* Dashboard Content */}
                {user?.rol === 'PROVEEDOR' && (
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                            <Star className="h-6 w-6 text-yellow-500 mr-2" />
                            Mis Servicios Ofrecidos
                        </h2>
                        {myServices.length === 0 ? (
                            <div className="text-center py-10 bg-white rounded-lg shadow-sm border border-gray-100">
                                <p className="text-gray-500">No has publicado servicios aún.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {myServices.map(service => (
                                    <div key={service._id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
                                        <div className="h-32 bg-gray-100 relative">
                                            {service.images && service.images[0] ? (
                                                <img src={`${baseURL}${service.images[0]}`} className="w-full h-full object-cover" alt={service.titulo} />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">Sin Imagen</div>
                                            )}
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-bold text-gray-900 mb-1 truncate">{service.titulo}</h3>
                                            <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                                                <span>{service.categoria}</span>
                                                <span className="font-semibold text-gray-900">${service.precio}</span>
                                            </div>
                                            <div className="pt-3 border-t border-gray-100 flex justify-between items-center text-sm">
                                                <div className="flex items-center text-yellow-500 font-bold">
                                                    <Star className="h-4 w-4 fill-current mr-1" />
                                                    5.0 <span className="text-gray-400 font-normal ml-1">(Mock)</span>
                                                </div>
                                                <button className="text-green-600 hover:text-green-700 font-medium">Ver Reviews</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                        {user?.rol === 'PROVEEDOR' ? 'Gestión de Reservas' : 'Mis Reservas'}
                    </h2>

                    {loading ? (
                        <div className="flex justify-center py-10">Cargando...</div>
                    ) : bookings.length === 0 ? (
                        <div className="text-center py-10 bg-white rounded-lg shadow-sm border border-gray-100">
                            <p className="text-gray-500">No tienes reservas activas.</p>
                        </div>
                    ) : (
                        <div className="bg-white shadow-sm border border-gray-100 overflow-hidden sm:rounded-xl">
                            <ul className="divide-y divide-gray-100">
                                {bookings.map((booking) => (
                                    <BookingCard
                                        key={booking._id}
                                        booking={booking}
                                        userRole={user?.rol || 'CLIENTE'}
                                        onUpdate={fetchData}
                                        onContact={handleContact}
                                    />
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

export default DashboardPage;
