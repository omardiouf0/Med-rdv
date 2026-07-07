import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
    const [statistiques, setStatistiques] = useState({
        medecins: 0,
        patients: 0,
        rendezVous: 0
    });
    const [medecinsRecents, setMedecinsRecents] = useState([]);

    useEffect(() => {
        // Récupérer les statistiques
        axios.get('/api/stats').then(res => {
            setStatistiques(res.data);
        });

        // Récupérer les médecins récents
        axios.get('/api/medecins?limit=3').then(res => {
            setMedecinsRecents(res.data);
        });
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-linear-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 md:p-12 mb-8">
                <div className="max-w-3xl">
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">
                        Prenez rendez-vous en ligne avec un médecin
                    </h1>
                    <p className="text-lg mb-6 text-blue-100">
                        Trouvez le bon médecin, au bon moment, en quelques clics
                    </p>
                    <Link
                        to="/medecins"
                        className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                    >
                        Trouver un médecin →
                    </Link>
                </div>
            </div>

            {/* Statistiques */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <div className="text-3xl font-bold text-blue-600">{statistiques.medecins}</div>
                    <div className="text-gray-600">Médecins disponibles</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <div className="text-3xl font-bold text-green-600">{statistiques.patients}</div>
                    <div className="text-gray-600">Patients inscrits</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <div className="text-3xl font-bold text-orange-600">{statistiques.rendezVous}</div>
                    <div className="text-gray-600">Rendez-vous</div>
                </div>
            </div>

            {/* Médecins récents */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Médecins récents</h2>
                    <Link to="/medecins" className="text-blue-600 hover:underline">Voir tous →</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {medecinsRecents.map(m => (
                        <div key={m.id} className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl font-bold">
                                    {m.user.prenom.charAt(0)}{m.user.nom.charAt(0)}
                                </div>
                                <div className="ml-3">
                                    <h3 className="font-semibold">{m.user.nom} {m.user.prenom}</h3>
                                    <p className="text-sm text-gray-600">{m.specialite.nom}</p>
                                </div>
                            </div>
                            <Link
                                to={`/medecins/${m.id}`}
                                className="block text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                            >
                                Voir le profil
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}