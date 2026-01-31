import api from './api';

export const getFavorites = async () => {
    const response = await api.get('/users/favorites');
    return response.data;
};

export const toggleFavorite = async (serviceId: string) => {
    const response = await api.post('/users/favorites', { serviceId });
    // Returns true if the service is now in favorites (we check existence in the returned list)
    // The backend returns the full favorites array (populated). 
    // We check if any of the favorites has the matching _id.
    const favorites = response.data;
    return favorites.some((fav: any) => fav._id === serviceId);
};
