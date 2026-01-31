import { Request, Response } from 'express';
import Chat from '../models/Chat';
import User from '../models/User';
import { sendEmail } from '../services/emailService';

interface AuthRequest extends Request {
    user?: any;
}

// Create or get existing chat
export const createChat = async (req: AuthRequest, res: Response): Promise<void> => {
    const { recipientId } = req.body;

    try {
        // Check if chat already exists
        let chat = await Chat.findOne({
            participants: { $all: [req.user.id, recipientId] }
        });

        if (!chat) {
            chat = new Chat({
                participants: [req.user.id, recipientId],
                messages: []
            });
            await chat.save();
        }

        const populatedChat = await Chat.findById(chat._id)
            .populate('participants', 'nombre email profileImage');

        res.json(populatedChat);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

// Get user's chats
export const getMyChats = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const chats = await Chat.find({
            participants: { $in: [req.user.id] }
        })
            .populate('participants', 'nombre email profileImage')
            .sort({ lastMessage: -1 });

        res.json(chats);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

// Get messages for a specific chat
export const getChatById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const chat = await Chat.findById(req.params.id)
            .populate('participants', 'nombre email profileImage');

        if (!chat) {
            res.status(404).json({ message: 'Chat not found' });
            return;
        }

        // Verify participation
        if (!chat.participants.some((p: any) => (p._id ? p._id.toString() : p.toString()) === req.user.id)) {
            res.status(403).json({ message: 'Not authorized' });
            return;
        }

        res.json(chat);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};

// Send message
export const sendMessage = async (req: AuthRequest, res: Response): Promise<void> => {
    const { content } = req.body;
    const chatId = req.params.id;

    try {
        const chat = await Chat.findById(chatId);

        if (!chat) {
            res.status(404).json({ message: 'Chat not found' });
            return;
        }

        const newMessage = {
            senderId: req.user.id,
            content,
            timestamp: new Date()
        };

        chat.messages.push(newMessage);
        chat.lastMessage = new Date();
        await chat.save();

        // Notify Recipient
        const recipientId = chat.participants.find((p: any) => (p._id ? p._id.toString() : p.toString()) !== req.user.id);

        if (recipientId) {
            const recipient = await User.findById(recipientId);
            if (recipient && recipient.email) {
                await sendEmail({
                    to: recipient.email,
                    subject: `Nuevo Mensaje de ${req.user.nombre || 'Usuario'}`,
                    html: `<p>Has recibido un nuevo mensaje:</p><blockquote>${content}</blockquote><p>Ve al chat para responder.</p>`
                });
            }
        }

        const updatedChat = await Chat.findById(chatId)
            .populate('participants', 'nombre email profileImage');

        res.json(updatedChat);
    } catch (error) {
        res.status(500).json({ message: (error as Error).message });
    }
};
