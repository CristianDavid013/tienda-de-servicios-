import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
    nombre: string;
    email: string;
    password?: string;
    rol: 'CLIENTE' | 'PROVEEDOR';
    favorites: mongoose.Schema.Types.ObjectId[];
    profileImage?: string;
}

const UserSchema: Schema = new Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    rol: { type: String, enum: ['CLIENTE', 'PROVEEDOR'], default: 'CLIENTE' },
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
    profileImage: { type: String }
}, {
    timestamps: true
});

export default mongoose.model<IUser>('User', UserSchema);
