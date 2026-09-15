import React, { useState, useEffect } from 'react';
import './MediaCell.css';
import Section from '../../../HomePage/Section/Section';
import Navbar from '../../../HomePage/navbar/Navbar';
import Footer from '../../../HomePage/Footer/Footer';

const MediaCell = () => {
  const [mediaMembers, setMediaMembers] = useState([]);
  const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

  useEffect(() => {
    fetch(`${API_URL}/kec/media-cell`)
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.members)) {
          setMediaMembers(data.members);
        }
      })
      .catch((err) => console.error('Error fetching media cell members:', err));
  }, [API_URL]);

  return (
    <>
      <Navbar />
      <Section />
      <div className="media-container">
        <h2> Media Cell</h2>
        <div className="table-wrapper">
          <table className="media-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {mediaMembers.map((member, index) => (
                <tr key={member.id || index}>
                  <td>{member.name}</td>
                  <td>{member.role || member.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default MediaCell;
