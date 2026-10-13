import React from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import {
  FaUtensils,
  FaStore,
  FaCoffee,
  FaPrint,
  FaHeartbeat,
  FaLandmark,
  FaEnvelope,
  FaCut,
  FaClock,
  FaMapMarkerAlt,
  FaPhoneAlt
} from 'react-icons/fa';

import foodcourtImg from '../../assets/images/foodcourt.webp';
import dispensaryImg from '../../assets/images/dispensary.webp';
import ambulanceImg from '../../assets/images/ambulance.webp';
import bankImg from '../../assets/images/bank.webp';

const facilitiesList = [
  {
    id: 'foodcourt',
    title: 'Foodcourt & Dining',
    icon: <FaUtensils />,
    image: foodcourtImg,
    badge: 'Multi-Cuisine',
    description:
      'Modern, hygienic air-cooled food court offering multi-cuisine delicacies, healthy juice bars, South/North Indian snacks, and bakery items with cashless POS payment facilities.',
    timings: '7:30 AM – 8:30 PM (Daily)',
    location: 'Adjacent to Mechanical Block',
    contact: 'Extn: 540'
  },
  {
    id: 'amenities',
    title: 'Amenities Centre',
    icon: <FaStore />,
    image: foodcourtImg,
    badge: 'Daily Needs',
    description:
      'Comprehensive campus supermarket stocking daily essentials, toiletries, stationery supplies, snacks, packaged drinking water, and college branded merchandise.',
    timings: '8:00 AM – 7:30 PM',
    location: 'Student Amenities Complex',
    contact: 'Extn: 542'
  },
  {
    id: 'kiosks',
    title: 'Refreshment Kiosks',
    icon: <FaCoffee />,
    image: foodcourtImg,
    badge: 'Quick Bites',
    description:
      'Mini food kiosks and tea/coffee stalls strategically distributed across Science Block, IT Park, and Main Block for quick snacks between lecture hours.',
    timings: '8:30 AM – 6:00 PM',
    location: 'Across Campus Blocks',
    contact: 'Extn: 545'
  },
  {
    id: 'xerox',
    title: 'Xerox & Reprographic Centre',
    icon: <FaPrint />,
    image: foodcourtImg,
    badge: 'Printing & Binding',
    description:
      'High-speed digital photocopying, laser color printing, thesis hardcover binding, spiral binding, and large-format CAD engineering drawing plotting services.',
    timings: '8:00 AM – 7:00 PM',
    location: 'Library Ground Floor & Amenities Centre',
    contact: 'Extn: 548'
  },
  {
    id: 'dispensary',
    title: 'Dispensary & 24/7 Ambulance',
    icon: <FaHeartbeat />,
    image: dispensaryImg,
    badge: 'Medical Care',
    description:
      'Well-equipped on-campus health clinic with resident medical officers, certified nursing staff, observation beds, emergency medications, and a dedicated 24/7 emergency ambulance.',
    timings: '24 Hours Emergency Service',
    location: 'Near Men’s Hostel B Block',
    contact: 'Emergency: (04294) 226500 / 99422 26500'
  },
  {
    id: 'bank-atm',
    title: 'Bank & ATM Services',
    icon: <FaLandmark />,
    image: bankImg,
    badge: 'Banking & Financials',
    description:
      'Full-fledged Karur Vysya Bank (KVB) campus branch offering student zero-balance accounts, educational fee payment counters, and 2 on-campus 24/7 ATMs.',
    timings: 'Bank: 9:30 AM – 3:30 PM | ATM: 24/7',
    location: 'Administrative Block Entrance',
    contact: 'KVB Branch: (04294) 226530'
  },
  {
    id: 'post-office',
    title: 'Campus Post Office',
    icon: <FaEnvelope />,
    image: bankImg,
    badge: 'Postal & Couriers',
    description:
      'Official India Post branch (Kongu Engg College SO - Pin 638060) providing Speed Post, registered parcels, recurring deposits, and postal courier delivery for students.',
    timings: '9:00 AM – 4:00 PM (Mon–Sat)',
    location: 'Near College Main Gate',
    contact: 'Postal Pin: 638060'
  },
  {
    id: 'saloon',
    title: 'Saloon & Grooming Centre',
    icon: <FaCut />,
    image: foodcourtImg,
    badge: 'Personal Grooming',
    description:
      'Hygienic personal grooming, hair cutting, and styling saloons operating with separate professional sections for male and female resident students.',
    timings: '4:00 PM – 8:30 PM (Weekdays) | 9:00 AM – 7:00 PM (Sundays)',
    location: 'Hostel Amenities Complex',
    contact: 'Extn: 552'
  }
];

const Facilities = () => {
  return (
    <StudentWelfareLayout
      title="Campus Facilities & Daily Amenities"
      subtitle="Modern utility services, dining spaces, medical care, and everyday conveniences designed to provide a comfortable home away from home."
    >
      <div className="sw-section-header" data-aos="fade-up">
        <h2>Student Welfare Facilities</h2>
        <p>Comprehensive on-campus utilities ensuring student comfort and safety</p>
      </div>

      <div className="sw-facilities-grid">
        {facilitiesList.map((fac, index) => (
          <div className="sw-facility-card" key={fac.id} data-aos="fade-up" data-aos-delay={(index % 3) * 100}>
            <div className="sw-facility-img-wrap">
              <img src={fac.image} alt={fac.title} className="sw-facility-img" />
              <span className="sw-facility-badge">{fac.badge}</span>
            </div>

            <div className="sw-facility-body">
              <h3>
                <span style={{ marginRight: '8px', color: '#009edb' }}>{fac.icon}</span>
                {fac.title}
              </h3>
              <p>{fac.description}</p>

              <div className="sw-facility-meta">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaClock style={{ color: '#f59e0b', flexShrink: 0 }} />
                  <span><strong>Timings:</strong> {fac.timings}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaMapMarkerAlt style={{ color: '#ef4444', flexShrink: 0 }} />
                  <span><strong>Location:</strong> {fac.location}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FaPhoneAlt style={{ color: '#10b981', flexShrink: 0 }} />
                  <span><strong>Contact:</strong> {fac.contact}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </StudentWelfareLayout>
  );
};

export default Facilities;
