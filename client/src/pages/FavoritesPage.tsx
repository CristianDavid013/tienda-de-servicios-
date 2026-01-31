import { useEffect, useState } from 'react';
import { getFavorites } from '../services/favoritesService';
import ServiceCard from '../components/ServiceCard';
import Layout from '../components/Layout';
import { Heart } from 'lucide-react';

const FavoritesPage = () => {
    const [favorites, setFavorites] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFavorites = async () => {
            try {
                const data = await getFavorites();
                setFavorites(data);
            } catch (error) {
                console.error('Error fetching favorites:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFavorites();
    }, []);

    return (
        <Layout>
            <div className="flex items-center mb-8">
                <Heart className="h-8 w-8 text-red-500 mr-3 fill-current" />
                <h1 className="text-3xl font-bold text-gray-900">Saved Services</h1>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {favorites.length > 0 ? (
                        favorites.map((service) => (
                            <ServiceCard key={service._id} service={service} />
                        ))
                    ) : (
                        <div className="col-span-full text-center text-gray-500 py-12 bg-white rounded-lg border border-dashed border-gray-300">
                            <h3 className="text-lg font-medium text-gray-900">No saved services yet</h3>
                            <p className="mt-1 text-sm text-gray-500">Start exploring and save services you like!</p>
                        </div>
                    )}
                </div>
            )}
        </Layout>
    );
};

export default FavoritesPage;
