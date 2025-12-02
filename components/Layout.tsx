import React, { useState } from 'react';
import { ShoppingCart, User, Menu, X, Leaf, Search, LogOut } from 'lucide-react';
import { PageName, User as UserType } from '../types';

interface HeaderProps {
    navigate: (page: PageName, params?: any) => void;
    user: UserType | null;
    onLogout: () => void;
    cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ navigate, user, onLogout, cartCount }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('PLP', { query: searchQuery });
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-background-light/95 backdrop-blur-sm border-b border-border-light shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <button onClick={() => navigate('Home')} className="flex items-center gap-2 group">
                        <Leaf className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" fill="currentColor" />
                        <span className="text-xl font-bold tracking-tight text-text-light">Organica</span>
                    </button>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex space-x-8 items-center">
                        {['Categories', 'PLP', 'Deals', 'Sustainability'].map((page) => (
                            <button
                                key={page}
                                onClick={() => navigate(page as PageName)}
                                className="text-sm font-medium text-text-light hover:text-primary transition-colors uppercase tracking-wide"
                            >
                                {page === 'PLP' ? 'Shop' : page === 'Sustainability' ? 'About Us' : page}
                            </button>
                        ))}
                    </nav>

                    {/* Search Bar (Desktop) */}
                    <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-sm mx-8 gap-2">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-lg leading-5 bg-subtle-light text-text-light placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition-colors"
                                placeholder="Search products..."
                            />
                        </div>
                        <button 
                            type="submit" 
                            className="bg-primary hover:bg-primary-hover text-white p-2 rounded-lg transition-colors shadow-sm"
                            aria-label="Search"
                        >
                            <Search className="w-5 h-5" />
                        </button>
                    </form>

                    {/* Right Icons */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        <button
                            onClick={() => user ? navigate('Dashboard') : navigate('Login')}
                            className="p-2 rounded-lg text-text-light hover:bg-subtle-light transition-colors relative group"
                            title={user ? "Dashboard" : "Login"}
                        >
                            {user?.avatar ? (
                                <img src={user.avatar} alt="User" className="w-6 h-6 rounded-full border border-border-light" />
                            ) : (
                                <User className="w-6 h-6" />
                            )}
                        </button>

                        <button
                            onClick={() => navigate('Cart')}
                            className="p-2 rounded-lg text-text-light hover:bg-subtle-light transition-colors relative"
                        >
                            <ShoppingCart className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                         {/* Mobile Menu Button */}
                         <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 text-gray-500 hover:text-primary transition"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            {isMenuOpen && (
                <div className="md:hidden bg-background-light border-t border-border-light">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <form onSubmit={(e) => { handleSearch(e); setIsMenuOpen(false); }} className="px-3 pb-2 flex gap-2">
                             <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="block w-full px-3 py-2 border border-border-light rounded-lg leading-5 bg-subtle-light text-text-light placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                                placeholder="Search products..."
                            />
                            <button type="submit" className="bg-primary text-white p-2 rounded-lg">
                                <Search className="w-5 h-5" />
                            </button>
                        </form>
                         {['Categories', 'PLP', 'Deals', 'Sustainability'].map((page) => (
                            <button
                                key={page}
                                onClick={() => {
                                    navigate(page as PageName);
                                    setIsMenuOpen(false);
                                }}
                                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-text-light hover:bg-subtle-light hover:text-primary"
                            >
                                {page === 'PLP' ? 'Shop' : page === 'Sustainability' ? 'About Us' : page}
                            </button>
                        ))}
                         <button
                            onClick={() => {
                                user ? navigate('Dashboard') : navigate('Login');
                                setIsMenuOpen(false);
                            }}
                            className="flex items-center w-full text-left px-3 py-2 rounded-md text-base font-medium text-text-light hover:bg-subtle-light hover:text-primary mt-4 border-t border-border-light pt-4"
                        >
                             <User className="w-5 h-5 mr-3" />
                             {user ? "Dashboard" : "Login"}
                        </button>
                        {user && (
                            <button
                                onClick={() => {
                                    onLogout();
                                    setIsMenuOpen(false);
                                }}
                                className="flex items-center w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50"
                            >
                                <LogOut className="w-5 h-5 mr-3" />
                                Logout
                            </button>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export const Footer: React.FC<{ navigate: (page: PageName) => void }> = ({ navigate }) => (
    <footer className="bg-subtle-light border-t border-border-light mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Leaf className="w-6 h-6 text-primary" fill="currentColor" />
                        <span className="text-xl font-bold text-text-light">Organica</span>
                    </div>
                    <p className="text-sm text-gray-500">
                        Pure food, pure life. Connecting you with the finest organic produce directly from sustainable farms.
                    </p>
                </div>
                
                <div>
                    <h3 className="font-bold text-text-light mb-4">Shop</h3>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><button onClick={() => navigate('PLP')} className="hover:text-primary">Vegetables</button></li>
                        <li><button onClick={() => navigate('PLP')} className="hover:text-primary">Fruits</button></li>
                        <li><button onClick={() => navigate('PLP')} className="hover:text-primary">Pantry</button></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-text-light mb-4">Support</h3>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><button className="hover:text-primary">Contact Us</button></li>
                        <li><button className="hover:text-primary">FAQs</button></li>
                        <li><button className="hover:text-primary">Shipping & Returns</button></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-text-light mb-4">Newsletter</h3>
                    <div className="flex gap-2">
                        <input type="email" placeholder="Enter your email" className="flex-1 rounded-lg border-none bg-white py-2 px-3 text-sm focus:ring-1 focus:ring-primary" />
                        <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary-hover">
                            Join
                        </button>
                    </div>
                </div>
            </div>
            <div className="border-t border-border-light mt-12 pt-8 text-center text-sm text-gray-400">
                &copy; 2024 Organica. All rights reserved.
            </div>
        </div>
    </footer>
);