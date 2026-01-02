import React from 'react';
import Navbar from './Navbar';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8">
                {children}
            </main>
            <footer className="bg-gray-800 text-white py-4 text-center mt-auto">
                <p>&copy; {new Date().getFullYear()} Product Dashboard. Built with React & Redux Toolkit.</p>
            </footer>
        </div>
    );
};

export default Layout;
