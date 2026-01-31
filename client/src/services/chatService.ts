import api from './api';

export const createChat = async (recipientId: string) => {
    const response = await api.post('/chats', { recipientId });
    return response.data;
};

export const getMyChats = async () => {
    const response = await api.get('/chats');
    return response.data;
};

export const getChatById = async (id: string) => {
    const response = await api.get(`/chats/${id}`);
    return response.data;
};

export const sendMessage = async (chatId: string, content: string) => {
    const response = await api.post(`/chats/${chatId}/messages`, { content });
    return response.data;
};
