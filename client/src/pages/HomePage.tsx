import { useEffect, useState } from 'react';
import { getServices } from '../services/serviceService';
import ServiceCard from '../components/ServiceCard';
import Layout from '../components/Layout';
import { Search } from 'lucide-react';

const HomePage = () => {
    const [services, setServices] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const data = await getServices();
                setServices(data);
            } catch (error) {
                console.error('Error fetching services:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    const filteredServices = services.filter(service =>
        service.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.categoria.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Layout>
            {/* Hero Section */}
            <div className="bg-white text-gray-900 py-16 -mt-8 mb-12 rounded-xl relative overflow-hidden shadow-sm border border-gray-100">
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-gray-900">
                        Find the perfect <span className="italic font-serif text-green-600">freelance</span> user for your business
                    </h1>
                    <div className="max-w-2xl mx-auto relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-24 py-4 rounded-full border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent font-medium shadow-sm transition-all"
                            placeholder="Try 'logo design' or 'video editing'"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="absolute right-2 top-2 bottom-2 bg-green-600 text-white px-6 rounded-full font-bold hover:bg-green-700 transition">
                            Search
                        </button>
                    </div>
                    <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-medium">
                        <span className="text-gray-500">Popular:</span>
                        <button onClick={() => setSearchTerm('Web')} className="border border-gray-200 text-gray-600 hover:bg-green-50 hover:border-green-200 hover:text-green-700 px-3 py-1 rounded-full transition">Website Design</button>
                        <button onClick={() => setSearchTerm('Tecnología')} className="border border-gray-200 text-gray-600 hover:bg-green-50 hover:border-green-200 hover:text-green-700 px-3 py-1 rounded-full transition">WordPress</button>
                        <button onClick={() => setSearchTerm('Logo')} className="border border-gray-200 text-gray-600 hover:bg-green-50 hover:border-green-200 hover:text-green-700 px-3 py-1 rounded-full transition">Logo Design</button>
                        <button onClick={() => setSearchTerm('Salud')} className="border border-gray-200 text-gray-600 hover:bg-green-50 hover:border-green-200 hover:text-green-700 px-3 py-1 rounded-full transition">Health</button>
                    </div>
                </div>
                {/* Decorative Pattern - lighter/subtle */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-green-50 opacity-50 blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-50 opacity-50 blur-3xl"></div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
                </div>
            ) : (
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Popular Services</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredServices.length > 0 ? (
                            filteredServices.map((service) => (
                                <ServiceCard key={service._id} service={service} />
                            ))
                        ) : (
                            <div className="col-span-full text-center text-gray-500 py-12">
                                No se encontraron servicios.
                            </div>
                        )}
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default HomePage;
