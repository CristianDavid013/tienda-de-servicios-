import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center gap-8">
                        <Link to="/" className="text-3xl font-display font-black text-gray-900 tracking-tighter">
                            Service<span className="text-green-500">Pro.</span>
                        </Link>
                        <div className="hidden md:flex relative w-96">
                            <input
                                type="text"
                                placeholder="What service are you looking for?"
                                className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900"
                            />
                            <div className="absolute right-0 top-0 h-full bg-gray-900 rounded-r-md px-3 flex items-center justify-center cursor-pointer">
                                <span className="text-white">🔍</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <Link to="/" className="text-gray-600 font-semibold hover:text-green-500 transition hidden md:block">Explore</Link>
                        <Link to="/" className="text-gray-600 font-semibold hover:text-green-500 transition hidden md:block">Become a Seller</Link>

                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                {user?.rol === 'PROVEEDOR' && (
                                    <Link to="/create-service" className="text-gray-600 hover:text-green-500 font-medium">
                                        Publicar
                                    </Link>
                                )}
                                <Link to="/messages" className="text-gray-600 hover:text-green-500 font-medium">
                                    Messages
                                </Link>
                                <Link to="/favorites" className="text-gray-600 hover:text-green-500 font-medium">
                                    Saved
                                </Link>
                                <Link to="/dashboard" className="text-gray-600 hover:text-green-500 font-medium">
                                    Dashboard
                                </Link>
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                                        {user?.nombre.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="text-gray-400 hover:text-red-500"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-gray-700 font-semibold hover:text-green-500 transition">
                                    Sign In
                                </Link>
                                <Link to="/register" className="border border-green-500 text-green-500 px-5 py-2 rounded-md font-bold hover:bg-green-500 hover:text-white transition">
                                    Join
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-200 py-2 hidden md:block text-sm text-gray-500 overflow-x-auto">
                <div className="max-w-7xl mx-auto px-4 flex gap-6 whitespace-nowrap">
                    <a href="#" className="hover:text-gray-900">Graphics & Design</a>
                    <a href="#" className="hover:text-gray-900">Programming & Tech</a>
                    <a href="#" className="hover:text-gray-900">Digital Marketing</a>
                    <a href="#" className="hover:text-gray-900">Video & Animation</a>
                    <a href="#" className="hover:text-gray-900">Writing & Translation</a>
                    <a href="#" className="hover:text-gray-900">Music & Audio</a>
                    <a href="#" className="hover:text-gray-900">Business</a>
                    <a href="#" className="hover:text-gray-900">Data</a>
                    <a href="#" className="hover:text-gray-900">Photography</a>
                    <a href="#" className="hover:text-gray-900">AI Services</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
