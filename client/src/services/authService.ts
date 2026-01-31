import api from './api';

export const registerUser = async (userData: any) => {
    const response = await api.post('/auth/register', userData);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const loginUser = async (userData: any) => {
    const response = await api.post('/auth/login', userData);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

// Profile functions
export const getProfile = async () => {
    const response = await api.get('/users/profile');
    return response.data;
};

export const updateProfile = async (userData: any) => {
    const response = await api.put('/users/profile', userData);
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const getProviderProfile = async (id: string) => {
    const response = await api.get(`/users/provider/${id}`);
    return response.data;
};
