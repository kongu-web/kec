import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import CellClubTemplate from './CellClubTemplate';
import { clubsData } from './clubsData';
import NccClub from '../NCC/NccClub';
import NssClub from '../NSS/NssClub';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://kecbackend.navaneeth.space');

const ClubDetail = () => {
    const { id } = useParams();
    const [club, setClub] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClub = async () => {
            const foundClub = clubsData.find(c => c.id === id);
            let dynamicClub = null;

            try {
                const API = process.env.REACT_APP_API_URL || API_URL;
                const resp = await fetch(`${API}/kec/student-centric/clubs`);
                if (resp.ok) {
                    const data = await resp.json();
                    dynamicClub = data.find(c => c.id === id);
                }
            } catch (err) {
                console.error("Failed to fetch dynamic club details", err);
            }

            const baseClub = foundClub || dynamicClub;
            if (!baseClub) {
                setClub(null);
                setLoading(false);
                return;
            }

            let staticCoords = [];
            if (foundClub) {
                if (Array.isArray(foundClub.coordinators)) {
                    staticCoords = foundClub.coordinators;
                } else if (typeof foundClub.coordinators === 'string') {
                    try { staticCoords = JSON.parse(foundClub.coordinators || '[]'); } catch (e) {}
                }
            }

            let finalCoords = staticCoords;
            if (dynamicClub && dynamicClub.coordinators !== null && dynamicClub.coordinators !== undefined) {
                try {
                    finalCoords = typeof dynamicClub.coordinators === 'string'
                        ? JSON.parse(dynamicClub.coordinators)
                        : dynamicClub.coordinators;
                } catch (e) {
                    finalCoords = [];
                }
            }

            setClub({
                ...baseClub,
                about: dynamicClub?.about || baseClub.about || `Activities and events for ${baseClub.name}`,
                objectives: dynamicClub?.objectives 
                    ? dynamicClub.objectives.split('\n').map(o => o.trim()).filter(Boolean) 
                    : (Array.isArray(baseClub.objectives) ? baseClub.objectives : []),
                coordinators: finalCoords
            });
            setLoading(false);
        };
        fetchClub();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return null; // Or a spinner

    if (!club) {
        return <Navigate to="/student-centric-activities" replace />;
    }

    // Use standalone components for NCC and NSS
    if (id === 'ncc') return <NccClub />;
    if (id === 'nss') return <NssClub />;

    return <CellClubTemplate {...club} />;
};

export default ClubDetail;
