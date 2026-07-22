import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import CellClubTemplate from './CellClubTemplate';
import { clubsData } from './clubsData';
import NccClub from '../NCC/NccClub';
import NssClub from '../NSS/NssClub';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const ClubDetail = () => {
    const { id } = useParams();
    const [club, setClub] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClub = async () => {
            const foundClub = clubsData.find(c => c.id === id);
            if (foundClub) {
                setClub(foundClub);
                setLoading(false);
            } else {
                try {
                    const API = process.env.REACT_APP_API_URL || API_URL;
                    const resp = await fetch(`${API}/kec/student-centric/clubs`);
                    if (resp.ok) {
                        const data = await resp.json();
                        const dynamicClub = data.find(c => c.id === id);
                        if (dynamicClub) {
                            setClub({
                                ...dynamicClub,
                                about: dynamicClub.about || `Activities and events for ${dynamicClub.name}`,
                                objectives: dynamicClub.objectives ? dynamicClub.objectives.split('\n').map(o => o.trim()).filter(Boolean) : [],
                                coordinators: dynamicClub.coordinators ? JSON.parse(dynamicClub.coordinators) : []
                            });
                        }
                    }
                } catch (err) {
                    console.error("Failed to fetch dynamic club", err);
                } finally {
                    setLoading(false);
                }
            }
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
