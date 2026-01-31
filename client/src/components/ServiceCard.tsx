import { useState, useEffect } from 'react';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { toggleFavorite } from '../services/favoritesService';

interface ServiceCardProps {
    service: {
        _id: string;
        titulo: string;
        descripcion: string;
        precio: number;
        categoria: string;
        providerId: {
            nombre: string;
        };
    };
}

const ServiceCard = ({ service }: ServiceCardProps) => {
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const checkStatus = async () => {
            // Ideally we should cache favorites or pass them from parent to avoid N+1 queries.
            // For now, we will rely on a simpler approach or default to false to prevent errors,
            // as fetching all favorites for every card is too heavy.
            // A better approach for commercial app: Fetch user profile with favorites IDs on mount.
            // For now, we default to false.
        };
        checkStatus();
    }, [service._id]);

    const handleToggleFavorite = async (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        const newState = await toggleFavorite(service._id);
        setIsFavorite(newState);
    };

    // Generate a consistent placeholder image based on category
    const getImage = (cat: string) => {
        const images: { [key: string]: string } = {
            'Tecnología': 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'Educación': 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'Hogar': 'https://images.unsplash.com/photo-1581578731117-104f8a746924?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'Eventos': 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
            'Salud y Bienestar': 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        };
        return images[cat] || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';
    };

    return (
        <div className="group bg-white rounded border border-gray-200 hover:shadow-lg transition-all duration-300 flex flex-col h-full cursor-pointer">
            <div className="relative h-48 overflow-hidden rounded-t">
                <img
                    src={getImage(service.categoria)}
                    alt={service.titulo}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center mb-2">
                    <div className="h-6 w-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600 mr-2">
                        {service.providerId?.nombre ? service.providerId.nombre.charAt(0) : 'U'}
                    </div>
                    <span className="text-sm font-semibold text-gray-900 hover:underline">
                        {service.providerId?.nombre || 'Adan Mas'}
                    </span>
                    <span className="ml-auto text-xs text-gray-400">Level 2 Seller</span>
                </div>

                <h3 className="text-gray-900 group-hover:text-green-600 font-medium mb-1 line-clamp-2 text-base leading-tight">
                    <Link to={`/service/${service._id}`}>
                        I will {service.titulo.toLowerCase()}
                    </Link>
                </h3>

                <div className="flex items-center mt-1 mb-4">
                    <span className="text-yellow-400">★</span>
                    <span className="font-bold text-sm ml-1">5.0</span>
                    <span className="text-gray-400 text-sm ml-1">(23)</span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                    <button
                        onClick={handleToggleFavorite}
                        className={`hover:scale-110 transition-transform ${isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
                    >
                        <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <div className="flex flex-col items-end">
                        <span className="text-xs text-gray-500 font-semibold uppercase">Starting at</span>
                        <span className="text-lg font-bold text-gray-900">${service.precio}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;
