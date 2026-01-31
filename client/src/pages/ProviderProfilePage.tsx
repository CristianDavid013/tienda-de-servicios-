import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProviderProfile } from '../services/authService';
import { createChat } from '../services/chatService';
import Layout from '../components/Layout';
import { User, Mail, Star, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProviderProfilePage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [provider, setProvider] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProvider = async () => {
            try {
                if (id) {
                    const data = await getProviderProfile(id);
                    setProvider(data);
                }
            } catch (error) {
                console.error('Error fetching provider:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProvider();
    }, [id]);

    const handleContact = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            const chat = await createChat(provider._id);
            navigate(`/chat?chatId=${chat._id}`);
        } catch (error) {
            console.error('Error creating chat:', error);
        }
    };

    const baseURL = "http://localhost:5000";

    if (loading) return <Layout><div className="text-center py-10">Cargando...</div></Layout>;
    if (!provider) return <Layout><div className="text-center py-10">Proveedor no encontrado</div></Layout>;

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="h-48 bg-green-600"></div>
                    <div className="px-8 pb-8">
                        <div className="relative flex justify-between items-end -mt-16 mb-6">
                            <div className="h-32 w-32 rounded-full ring-4 ring-white bg-gray-200 overflow-hidden flex items-center justify-center">
                                {provider.profileImage ? (
                                    <img src={`${baseURL}${provider.profileImage}`} alt={provider.nombre} className="h-full w-full object-cover" />
                                ) : (
                                    <User className="h-16 w-16 text-gray-400" />
                                )}
                            </div>
                            {user?._id !== provider._id && (
                                <button
                                    onClick={handleContact}
                                    className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition flex items-center shadow-md"
                                >
                                    <MessageCircle className="h-5 w-5 mr-2" />
                                    Contactar
                                </button>
                            )}
                        </div>

                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">{provider.nombre}</h1>
                            <div className="flex items-center text-gray-500 mt-1">
                                <Mail className="h-4 w-4 mr-1" />
                                {provider.email}
                            </div>
                            <div className="mt-4 flex gap-4">
                                <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full text-yellow-700 text-sm font-medium border border-yellow-100">
                                    <Star className="h-4 w-4 mr-1 fill-current" />
                                    5.0 Rating (Mock)
                                </div>
                                <div className="bg-green-50 px-3 py-1 rounded-full text-green-700 text-sm font-medium border border-green-100">
                                    {provider.services?.length || 0} Servicios
                                </div>
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Servicios Ofrecidos</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {provider.services?.map((service: any) => (
                                <div key={service._id} className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
                                    <div className="h-40 bg-gray-100 relative">
                                        {service.images && service.images[0] ? (
                                            <img src={`${baseURL}${service.images[0]}`} className="w-full h-full object-cover" alt={service.titulo} />
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-gray-400">Sin Imagen</div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold text-lg mb-1 group-hover:text-green-600 transition">{service.titulo}</h3>
                                        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{service.descripcion}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-gray-900">${service.precio}</span>
                                            <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{service.categoria}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ProviderProfilePage;
