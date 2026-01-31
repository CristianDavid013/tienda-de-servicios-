import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
    clientId: mongoose.Schema.Types.ObjectId;
    serviceId: mongoose.Schema.Types.ObjectId;
    fecha: Date;
    estado: 'PENDIENTE' | 'CONFIRMADA' | 'RECHAZADA';
}

const BookingSchema: Schema = new Schema({
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    fecha: { type: Date, required: true },
    estado: { type: String, enum: ['PENDIENTE', 'CONFIRMADA', 'RECHAZADA'], default: 'PENDIENTE' }
}, {
    timestamps: true
});

export default mongoose.model<IBooking>('Booking', BookingSchema);
