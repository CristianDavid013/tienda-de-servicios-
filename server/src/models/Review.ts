import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
    serviceId: mongoose.Schema.Types.ObjectId;
    userId: mongoose.Schema.Types.ObjectId;
    rating: number;
    comment: string;
}

const ReviewSchema: Schema = new Schema({
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
}, {
    timestamps: true
});

export default mongoose.model<IReview>('Review', ReviewSchema);
