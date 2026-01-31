import api from './api';

export const getServices = async () => {
    const response = await api.get('/services');
    return response.data;
};

export const getServiceById = async (id: string) => {
    const response = await api.get(`/services/${id}`);
    return response.data;
};

export const createService = async (serviceData: any) => {
    const response = await api.post('/services', serviceData);
    return response.data;
};

export const getMyServices = async () => {
    const response = await api.get('/services/my-services');
    return response.data;
};

export const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};
