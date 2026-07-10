import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import CellClubTemplate from './CellClubTemplate';
import { clubsData } from './clubsData';
import NccClub from '../NCC/NccClub';
import NssClub from '../NSS/NssClub';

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
                    const resp = await fetch('http://localhost:8000/kec/student-centric/clubs');
                    if (resp.ok) {
                        const data = await resp.json();
                        const dynamicClub = data.find(c => c.id === id);
                        if (dynamicClub) {
                            setClub({
                                ...dynamicClub,
                                about: `Activities and events for ${dynamicClub.name}`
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
