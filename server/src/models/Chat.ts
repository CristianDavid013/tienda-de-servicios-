import mongoose, { Document, Schema } from 'mongoose';

interface IMessage {
    senderId: mongoose.Schema.Types.ObjectId;
    content: string;
    timestamp: Date;
}

export interface IChat extends Document {
    participants: mongoose.Schema.Types.ObjectId[];
    messages: IMessage[];
    lastMessage: Date;
}

const ChatSchema: Schema = new Schema({
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
    messages: [{
        senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now }
    }],
    lastMessage: { type: Date, default: Date.now }
}, {
    timestamps: true
});

export default mongoose.model<IChat>('Chat', ChatSchema);
