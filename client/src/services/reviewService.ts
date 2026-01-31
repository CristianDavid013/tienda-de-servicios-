import api from './api';

export const getReviewsByService = async (serviceId: string) => {
    const response = await api.get(`/reviews/${serviceId}`);
    return response.data;
};

export const createReview = async (reviewData: any) => {
    const response = await api.post('/reviews', reviewData);
    return response.data;
};
