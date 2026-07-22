import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../navbar/Navbar';
import Footer from '../Footer/Footer';
import eventsData from './eventsData';
import './EventsPage.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const EventsPage = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState('all'); // all, upcoming, completed
    const [category, setCategory] = useState('All');
    const [department, setDepartment] = useState('All');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedMonth, setSelectedMonth] = useState('All');
    const [selectedYear, setSelectedYear] = useState('All');

    // Helper to parse date
    const parseEventDate = (dateStr) => {
        if (dateStr.includes('-')) {
            const parts = dateStr.split(',');
            if (parts.length === 2) {
                const monthDayRange = parts[0].trim();
                const year = parts[1].trim();
                const monthDay = monthDayRange.split('-')[0].trim();
                return new Date(`${monthDay}, ${year}`);
            }
        }
        return new Date(dateStr);
    };

    const [allEvents, setAllEvents] = useState(() => {
        const initial = eventsData.map(event => ({
            ...event,
            parsedDate: parseEventDate(event.date)
        }));
        return initial;
    });

    useEffect(() => {
        const api_url = process.env.REACT_APP_API_URL || '';

        const formatDisplayDate = (dateObj) => {
            const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            const month = months[dateObj.getMonth()];
            const day = dateObj.getDate();
            const year = dateObj.getFullYear();
            return `${month} ${day}, ${year}`;
        };

        fetch(`${api_url}/kec/events`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch custom events");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    const dbEvents = data.map(item => {
                        const dateObj = new Date(item.date);
                        return {
                            id: `db-${item.id}`,
                            image: item.image_path.startsWith('http') ? item.image_path : `${api_url}${item.image_path}`,
                            title: item.title,
                            date: formatDisplayDate(dateObj),
                            description: item.description,
                            location: item.location,
                            time: item.time,
                            category: item.category,
                            department: item.department,
                            parsedDate: dateObj
                        };
                    });

                    const staticMapped = eventsData.map(event => ({
                        ...event,
                        parsedDate: parseEventDate(event.date)
                    }));

                    setAllEvents([...dbEvents, ...staticMapped]);
                }
            })
            .catch(err => {
                console.warn("Failed to load events from DB, using static only:", err);
            });
    }, []);

    // Get unique categories and departments
    const categories = ['All', ...new Set(allEvents.map(e => e.category).filter(Boolean))];
    const departments = ['All', ...new Set(allEvents.map(e => e.department).filter(Boolean))];

    // Generate years (e.g., current year +/- 2)
    const currentYear = new Date().getFullYear();
    const years = ['All', currentYear - 1, currentYear, currentYear + 1];
    const months = [
        { value: 'All', label: 'All Months' },
        { value: 0, label: 'January' }, { value: 1, label: 'February' },
        { value: 2, label: 'March' }, { value: 3, label: 'April' },
        { value: 4, label: 'May' }, { value: 5, label: 'June' },
        { value: 6, label: 'July' }, { value: 7, label: 'August' },
        { value: 8, label: 'September' }, { value: 9, label: 'October' },
        { value: 10, label: 'November' }, { value: 11, label: 'December' }
    ];

    // Filter logic
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    const filteredEvents = allEvents.filter(event => {
        const eventDate = event.parsedDate;
        const matchesCategory = category === 'All' || event.category === category;
        const matchesDepartment = department === 'All' || event.department === department;

        const matchesDate = (() => {
            if (selectedDate) {
                const d = new Date(selectedDate);
                const e = eventDate;
                return d.getFullYear() === e.getFullYear() &&
                    d.getMonth() === e.getMonth() &&
                    d.getDate() === e.getDate();
            } else {
                // Month/Year match
                const matchesMonth = selectedMonth === 'All' || eventDate.getMonth() === parseInt(selectedMonth);
                const matchesYear = selectedYear === 'All' || eventDate.getFullYear() === parseInt(selectedYear);
                return matchesMonth && matchesYear;
            }
        })();

        const matchesTime = (() => {
            if (filter === 'upcoming') return eventDate >= currentDate;
            if (filter === 'completed') return eventDate < currentDate;
            return true;
        })();

        return matchesCategory && matchesDepartment && matchesTime && matchesDate;
    });

    // Sort events
    const sortedEvents = (() => {
        const upcoming = filteredEvents.filter(e => e.parsedDate >= currentDate)
            .sort((a, b) => a.parsedDate - b.parsedDate);
        const completed = filteredEvents.filter(e => e.parsedDate < currentDate)
            .sort((a, b) => b.parsedDate - a.parsedDate);

        if (filter === 'upcoming') return upcoming;
        if (filter === 'completed') return completed;
        return [...upcoming, ...completed]; // Upcoming first, then completed
    })();

    return (
        <>
            <Navbar />
            <div className="events-page">
                {/* Header Section */}
                <div className="events-page-header">
                    <h1 className='page-title'>College Events</h1>
                </div>

                {/* Filter Controls */}
                <div className="events-controls">
                    {/* Time Filter Tabs */}
                    <div className="events-filter-tabs">
                        <button
                            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                            onClick={() => setFilter('all')}
                        >
                            All Events
                        </button>
                        <button
                            className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
                            onClick={() => setFilter('upcoming')}
                        >
                            Upcoming
                        </button>
                        <button
                            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                            onClick={() => setFilter('completed')}
                        >
                            Completed
                        </button>
                    </div>

                    <div className="dropdowns-container">
                        {/* Month Filter */}
                        <div className="month-filter">
                            <select
                                value={selectedMonth}
                                onChange={(e) => { setSelectedMonth(e.target.value); setSelectedDate(''); }}
                                className="category-select"
                                disabled={!!selectedDate}
                            >
                                {months.map((m) => (
                                    <option key={m.value} value={m.value}>
                                        {m.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Year Filter */}
                        <div className="year-filter">
                            <select
                                value={selectedYear}
                                onChange={(e) => { setSelectedYear(e.target.value); setSelectedDate(''); }}
                                className="category-select"
                                disabled={!!selectedDate}
                            >
                                <option value="All">All Years</option>
                                {years.map((y) => (
                                    y !== 'All' && <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                        </div>

                        {/* Date Filter */}
                        {/* <div className="date-filter">
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => {
                                    setSelectedDate(e.target.value);
                                    if (e.target.value) { setSelectedMonth('All'); setSelectedYear('All'); }
                                }}
                                className="category-select"
                                placeholder="Filter by Date"
                            />
                        </div> */}

                        {/* Category Filter */}
                        <div className="category-filter">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="category-select"
                            >
                                {categories.map((cat, index) => (
                                    <option key={index} value={cat}>
                                        {cat === 'All' ? 'All Categories' : cat}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Department Filter */}
                        <div className="department-filter">
                            <select
                                value={department}
                                onClick={(e) => setDepartment(e.target.value)} // Fixed onChange to onClick? No, stick to onChange, user code had onChange
                                onChange={(e) => setDepartment(e.target.value)}
                                className="category-select" // Reusing same style class
                            >
                                {departments.map((dept, index) => (
                                    <option key={index} value={dept}>
                                        {dept === 'All' ? 'All Departments' : dept}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Events Grid */}
                <div className="all-events-container">
                    {sortedEvents.length > 0 ? (
                        sortedEvents.map((event) => {
                            const isCompleted = parseEventDate(event.date) < currentDate;
                            return (
                                <div
                                    key={event.id}
                                    className={`event-grid-card ${isCompleted ? 'completed-event' : ''}`}
                                    onClick={() => navigate(`/event/${event.id}`)}
                                >
                                    <div className="grid-card-image">
                                        <img src={event.image} alt={event.title} />
                                    </div>
                                    <div className="grid-card-content">
                                        <h3>{event.title}</h3>
                                        <p className="grid-location">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                                            </svg>
                                            {event.location || "Location TBD"}
                                        </p>
                                        <div className="card-footer">
                                            <div className="grid-date-tag">
                                                {event.date}
                                            </div>
                                            <div className="read-more">Read More &rarr;</div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="no-events-found">
                            <h3>No events found matching your criteria.</h3>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default EventsPage;
