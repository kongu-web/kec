import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import CellClubTemplate from './CellClubTemplate';
import { clubsData } from './clubsData';
import NccClub from '../NCC/NccClub';
import NssClub from '../NSS/NssClub';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const ClubDetail = () => {
    const { id } = useParams();
    const [club, setClub] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClub = async () => {
            const cleanId = (id || '').trim().toLowerCase();
            const foundClub = clubsData.find(c => c.id.toLowerCase() === cleanId);
            let dynamicClub = null;

            try {
                const API = API_URL;
                const resp = await fetch(`${API}/kec/student-centric/clubs`);
                if (resp.ok) {
                    const data = await resp.json();
                    dynamicClub = data.find(c => c.id.toLowerCase() === cleanId);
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
                    const parsed = typeof dynamicClub.coordinators === 'string'
                        ? JSON.parse(dynamicClub.coordinators)
                        : dynamicClub.coordinators;
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        finalCoords = parsed;
                    }
                } catch (e) {
                    // keep staticCoords
                }
            }

            let staticStudentCoords = [];
            if (foundClub) {
                if (Array.isArray(foundClub.student_coordinators)) {
                    staticStudentCoords = foundClub.student_coordinators;
                } else if (typeof foundClub.student_coordinators === 'string') {
                    try { staticStudentCoords = JSON.parse(foundClub.student_coordinators || '[]'); } catch (e) {}
                }
            }

            let finalStudentCoords = staticStudentCoords;
            if (dynamicClub && dynamicClub.student_coordinators !== null && dynamicClub.student_coordinators !== undefined) {
                try {
                    const parsed = typeof dynamicClub.student_coordinators === 'string'
                        ? JSON.parse(dynamicClub.student_coordinators)
                        : dynamicClub.student_coordinators;
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        finalStudentCoords = parsed;
                    }
                } catch (e) {
                    // keep staticStudentCoords
                }
            }

            let parsedObjectives = [];
            if (dynamicClub?.objectives) {
                parsedObjectives = typeof dynamicClub.objectives === 'string'
                    ? dynamicClub.objectives.split('\n').map(o => o.trim()).filter(Boolean)
                    : (Array.isArray(dynamicClub.objectives) ? dynamicClub.objectives : []);
            } else if (baseClub?.objectives) {
                parsedObjectives = Array.isArray(baseClub.objectives)
                    ? baseClub.objectives
                    : (typeof baseClub.objectives === 'string' ? baseClub.objectives.split('\n').map(o => o.trim()).filter(Boolean) : []);
            }

            setClub({
                ...baseClub,
                id: dynamicClub?.id || baseClub.id,
                name: dynamicClub?.name || baseClub.name,
                category: dynamicClub?.category || baseClub.category,
                about: dynamicClub?.about || baseClub.about || `Activities and events for ${dynamicClub?.name || baseClub.name}`,
                objectives: parsedObjectives,
                coordinators: finalCoords,
                student_coordinators: finalStudentCoords
            });
            setLoading(false);
        };
        fetchClub();
        window.scrollTo(0, 0);
    }, [id]);

    if (loading) return null;

    if (!club) {
        return <Navigate to="/student-centric-activities" replace />;
    }

    // Use standalone components for NCC and NSS
    if (id?.toLowerCase() === 'ncc') return <NccClub />;
    if (id?.toLowerCase() === 'nss') return <NssClub />;

    return <CellClubTemplate {...club} />;
};

export default ClubDetail;
