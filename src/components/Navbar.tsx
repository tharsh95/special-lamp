import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';

const Navbar: React.FC = () => {
    const favorites = useAppSelector((state) => state.favorites.items);

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-xl font-bold text-gray-800">
                    Product Dashboard
                </Link>
                <div className="flex gap-4">
                    <Link to="/" className="text-gray-600 hover:text-gray-900">
                        Products
                    </Link>
                    <Link to="/favorites" className="text-gray-600 hover:text-gray-900 relative">
                        Favorites
                        {favorites.length > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                {favorites.length}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
