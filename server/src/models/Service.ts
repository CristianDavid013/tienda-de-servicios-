import mongoose, { Document, Schema } from 'mongoose';

export interface IService extends Document {
    titulo: string;
    descripcion: string;
    precio: number;
    categoria: string;
    images: string[];
    providerId: mongoose.Schema.Types.ObjectId;
}

const ServiceSchema: Schema = new Schema({
    titulo: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true },
    categoria: { type: String, required: true },
    images: [{ type: String }],
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, {
    timestamps: true
});

export default mongoose.model<IService>('Service', ServiceSchema);
