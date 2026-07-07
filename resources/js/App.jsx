import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import Medecins from './pages/Medecins';
import MedecinDetail from './pages/MedecinDetail';
import Specialites from './pages/Specialites';
import RendezVous from './pages/RendezVous';
import Profil from './pages/Profil';
import About from './pages/About';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="medecins" element={<Medecins />} />
                <Route path="medecins/:id" element={<MedecinDetail />} />
                <Route path="specialites" element={<Specialites />} />
                <Route path="rendez-vous" element={<RendezVous />} />
                <Route path="profil" element={<Profil />} />
                <Route path="about" element={<About />} />
            </Route>
        </Routes>
    );
}

export default App;