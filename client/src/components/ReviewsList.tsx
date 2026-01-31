import { Star } from 'lucide-react';

interface Review {
    _id: string;
    userId: { nombre: string; image?: string };
    rating: number;
    comment: string;
    createdAt: string;
}

const ReviewsList = ({ reviews }: { reviews: Review[] }) => {
    return (
        <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Reviews ({reviews.length})</h3>
            <div className="space-y-6">
                {reviews.map((review) => (
                    <div key={review._id} className="border-b border-gray-100 pb-6">
                        <div className="flex items-center mb-2">
                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold mr-3">
                                {review.userId.nombre.charAt(0)}
                            </div>
                            <div>
                                <div className="font-semibold text-gray-900">{review.userId.nombre}</div>
                                <div className="flex items-center text-sm text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-3 w-3 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                    ))}
                                    <span className="text-gray-400 ml-2 text-xs">{new Date(review.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-gray-600 ml-13">{review.comment}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewsList;
