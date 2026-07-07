import React, { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Layout() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Vérifier si l'utilisateur est connecté
        const token = localStorage.getItem('token');
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            axios.get('/api/user').then(res => {
                setUser(res.data);
            }).catch(() => {
                localStorage.removeItem('token');
                setUser(null);
            });
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-md sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-8">
                            <Link to="/" className="text-xl font-bold text-blue-600">
                                🏥 MediRDV
                            </Link>
                            
                            <div className="hidden md:flex space-x-4">
                                <Link to="/" className="text-gray-700 hover:text-blue-600">
                                    Accueil
                                </Link>
                                <Link to="/medecins" className="text-gray-700 hover:text-blue-600">
                                    Médecins
                                </Link>
                                <Link to="/specialites" className="text-gray-700 hover:text-blue-600">
                                    Spécialités
                                </Link>
                                {user && (
                                    <Link to="/rendez-vous" className="text-gray-700 hover:text-blue-600">
                                        Mes RDV
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            {user ? (
                                <>
                                    <Link to="/profil" className="flex items-center space-x-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                                            {user.prenom.charAt(0)}{user.nom.charAt(0)}
                                        </div>
                                        <span className="hidden md:inline">{user.prenom} {user.nom}</span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="text-red-600 hover:text-red-800"
                                    >
                                        Déconnexion
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-700 hover:text-blue-600">
                                        Connexion
                                    </Link>
                                    <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                                        Inscription
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Contenu principal */}
            <main className="container mx-auto px-4 py-8">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-6 mt-8">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="text-lg font-bold mb-2">MediRDV</h3>
                            <p className="text-gray-400">Prenez rendez-vous en ligne avec des médecins qualifiés</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Liens rapides</h4>
                            <ul className="space-y-1 text-gray-400">
                                <li><Link to="/medecins" className="hover:text-white">Médecins</Link></li>
                                <li><Link to="/specialites" className="hover:text-white">Spécialités</Link></li>
                                <li><Link to="/about" className="hover:text-white">À propos</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Contact</h4>
                            <p className="text-gray-400">Email: contact@medirdv.sn</p>
                            <p className="text-gray-400">Tél: +221 77 000 00 00</p>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 mt-4 pt-4 text-center text-gray-400">
                        <p>© 2026 MediRDV - Tous droits réservés</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}