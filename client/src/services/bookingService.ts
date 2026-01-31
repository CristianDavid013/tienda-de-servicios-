import api from './api';

export const createBooking = async (bookingData: any) => {
    const response = await api.post('/bookings', bookingData);
    return response.data;
};

export const getMyBookings = async () => {
    const response = await api.get('/bookings/my-bookings');
    return response.data;
};

export const updateBookingStatus = async (id: string, status: string) => {
    const response = await api.patch(`/bookings/${id}/status`, { estado: status });
    return response.data;
};

export const updateBooking = async (id: string, data: any) => {
    const response = await api.put(`/bookings/${id}`, data);
    return response.data;
};
