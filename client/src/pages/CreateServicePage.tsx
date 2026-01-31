import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadImage, createService } from '../services/serviceService';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';

const CreateServicePage = () => {
    const [titulo, setTitulo] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [precio, setPrecio] = useState('');
    const [categoria, setCategoria] = useState('');
    const [image, setImage] = useState<File | null>(null);
    const [error, setError] = useState('');
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (user?.rol !== 'PROVEEDOR') {
            setError('Solo los proveedores pueden crear servicios');
            return;
        }

        try {
            let imageUrl = '';
            if (image) {
                const uploadRes = await uploadImage(image);
                imageUrl = uploadRes.filePath;
            }

            await createService({
                titulo,
                descripcion,
                precio: Number(precio),
                categoria,
                images: imageUrl ? [imageUrl] : []
            });
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al crear el servicio');
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-900 border-b pb-2">Publicar Nuevo Servicio</h2>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Título del Servicio</label>
                        <input
                            type="text"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                            required
                            placeholder="Ej. Clases de Matemáticas Avanzadas"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Categoría</label>
                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 bg-white"
                        >
                            <option value="">Selecciona una categoría</option>
                            <option value="Hogar">Hogar</option>
                            <option value="Educación">Educación</option>
                            <option value="Tecnología">Tecnología</option>
                            <option value="Salud y Bienestar">Salud y Bienestar</option>
                            <option value="Eventos">Eventos</option>
                            <option value="Otros">Otros</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Descripción</label>
                        <textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            required
                            rows={4}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Imagen del Servicio</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Precio ($)</label>
                        <input
                            type="number"
                            value={precio}
                            onChange={(e) => setPrecio(e.target.value)}
                            required
                            min="0"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                        />
                    </div>
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="bg-green-600 text-white px-6 py-2 rounded-md font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
                        >
                            Publicar Servicio
                        </button>
                    </div>
                </form>
            </div>
        </Layout>
    );
};

export default CreateServicePage;
