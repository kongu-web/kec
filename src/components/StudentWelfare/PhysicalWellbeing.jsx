import React, { useState } from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import {
  FaRunning,
  FaDumbbell,
  FaFutbol,
  FaTableTennis,
  FaExternalLinkAlt,
  FaCalendarCheck,
  FaCheckCircle,
  FaClock,
  FaUser,
  FaIdBadge
} from 'react-icons/fa';

import gymImg from '../../assets/images/HomePage/gym.webp';
import sportsImg from '../../assets/images/HomePage/sports.webp';

const PhysicalWellbeing = () => {
  // Turf booking state
  const [turfData, setTurfData] = useState({
    studentName: '',
    rollNo: '',
    sport: 'Football',
    date: '',
    timeSlot: '05:00 PM - 06:00 PM',
    teamSize: '10'
  });
  const [turfSuccess, setTurfSuccess] = useState(false);

  // Pickleball booking state
  const [pickleData, setPickleData] = useState({
    studentName: '',
    rollNo: '',
    court: 'Court 1',
    date: '',
    timeSlot: '05:30 PM - 06:30 PM',
    needEquipment: 'Yes'
  });
  const [pickleSuccess, setPickleSuccess] = useState(false);

  const handleTurfSubmit = (e) => {
    e.preventDefault();
    if (!turfData.studentName || !turfData.rollNo || !turfData.date) return;
    setTurfSuccess(true);
    setTimeout(() => {
      // Keep feedback visible
    }, 100);
  };

  const handlePickleSubmit = (e) => {
    e.preventDefault();
    if (!pickleData.studentName || !pickleData.rollNo || !pickleData.date) return;
    setPickleSuccess(true);
  };

  return (
    <StudentWelfareLayout
      title="Physical Well-being & Sports Activities"
      subtitle="Fostering athletic excellence, personal fitness, and recreational play through world-class sporting grounds, gymnasiums, turf, and pickleball courts."
    >
      {/* ================= 1. SPORTS FACILITIES OVERVIEW ================= */}
      <div className="sw-card" data-aos="fade-up">
        <div className="sw-section-header">
          <h2>
            <FaRunning style={{ marginRight: '8px', color: '#009edb' }} />
            Campus Sports Infrastructure
          </h2>
          <p>Extensive Olympic and state-standard outdoor &amp; indoor facilities</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', alignItems: 'center' }}>
          <div>
            <p style={{ lineHeight: '1.7', color: '#475569', fontSize: '15px' }}>
              Kongu Engineering College believes that physical vitality is central to intellectual vigor. Spread over sprawling greenery, our sports complex features standard 400m athletic tracks, floodlit basketball and volleyball courts, tennis complexes, cricket turf pitches, and an air-conditioned indoor badminton arena.
            </p>
            <ul style={{ color: '#334155', fontSize: '14px', lineHeight: '1.8' }}>
              <li>🏅 400m Track with 8-lane synthetic running surfaces</li>
              <li>🏀 3 Floodlit Basketball Courts &amp; 2 Volleyball Courts</li>
              <li>🏏 Cricket Oval with standard turf &amp; clay practice nets</li>
              <li>🏸 Indoor Stadium with wooden sprung badminton courts</li>
            </ul>
            <div style={{ marginTop: '18px' }}>
              <a href="/facilities/physicaldept" className="sw-btn sw-btn-primary">
                Explore Physical Education Dept <FaExternalLinkAlt size={12} />
              </a>
            </div>
          </div>
          <div>
            <img
              src={sportsImg}
              alt="KEC Sports Complex"
              style={{ width: '100%', borderRadius: '14px', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}
            />
          </div>
        </div>
      </div>

      {/* ================= 2. GYMNASIUM & LINWAYS FEE PAYMENT ================= */}
      <div className="sw-card" data-aos="fade-up" style={{ borderLeft: '4px solid #f59e0b' }}>
        <div className="sw-section-header">
          <h2>
            <FaDumbbell style={{ marginRight: '8px', color: '#f59e0b' }} />
            Gymnasium &amp; Fitness Centre
          </h2>
          <p>Advanced strength and cardio equipment with certified physical trainers</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', alignItems: 'center' }}>
          <div>
            <img
              src={gymImg}
              alt="KEC Gymnasium"
              style={{ width: '100%', borderRadius: '14px', boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}
            />
          </div>
          <div>
            <p style={{ lineHeight: '1.7', color: '#475569', fontSize: '15px' }}>
              The KEC Fitness Centre houses motorized treadmills, elliptical cross-trainers, multi-station weight gyms, olympic barbells, and free weights. Separate sessions are scheduled for men and women students under the supervision of qualified fitness instructors.
            </p>

            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
              <strong style={{ color: '#303877', display: 'block', marginBottom: '6px' }}>Timings &amp; Batches:</strong>
              <div style={{ fontSize: '13.5px', color: '#64748b' }}>
                <div>• Morning Batch: 06:00 AM – 08:30 AM (Men &amp; Women)</div>
                <div>• Evening Batch: 04:30 PM – 07:30 PM (Men &amp; Women in designated halls)</div>
              </div>
            </div>

            {/* MANDATORY REMARK: LINWAYS FEE PAYMENT */}
            <div style={{ background: '#fffbeb', border: '1.5px solid #fde68a', padding: '18px', borderRadius: '12px' }}>
              <h4 style={{ margin: '0 0 6px', color: '#92400e', fontSize: '15px' }}>
                Gym Membership &amp; Fee Payment
              </h4>
              <p style={{ margin: '0 0 14px', fontSize: '13px', color: '#78350f' }}>
                As per college policy, all gym membership fees, locker renewals, and semester fitness passes must be paid online via the Linways Student Portal.
              </p>
              <a
                href="https://kec.linways.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="sw-btn sw-btn-accent"
                style={{ fontWeight: '700' }}
              >
                Fee Payment thr' Linways <FaExternalLinkAlt size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 3. SYNTHETIC TURF WITH BOOKING FORM ================= */}
      <div className="sw-card" data-aos="fade-up">
        <div className="sw-section-header">
          <h2>
            <FaFutbol style={{ marginRight: '8px', color: '#10b981' }} />
            Multi-Sport Synthetic Turf (Football / Box Cricket)
          </h2>
          <p>All-weather high-durability astroturf ground with floodlight play</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div>
            <p style={{ lineHeight: '1.7', color: '#475569', fontSize: '15px' }}>
              The synthetic turf arena offers 7-a-side football, box cricket, and conditioning drills. Slots are open for student teams during morning and evening recreation hours. Advance reservation is mandatory to avoid scheduling clashes.
            </p>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong style={{ color: '#303877', display: 'block', marginBottom: '8px' }}>Turf Regulations:</strong>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px', color: '#64748b', lineHeight: '1.6' }}>
                <li>Studded/metal cleats are prohibited; use flat rubber turf shoes.</li>
                <li>Each registered student group is allotted a 1-hour slot per booking.</li>
                <li>Maintain punctuality; unutilized slots are canceled after 15 mins.</li>
              </ul>
            </div>
          </div>

          {/* INTERACTIVE BOOKING FORM REQUIRED BY REMARKS */}
          <div className="sw-form-card">
            <h3 style={{ margin: '0 0 15px', color: '#303877', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaCalendarCheck style={{ color: '#009edb' }} /> Book Turf Slot
            </h3>

            {turfSuccess ? (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
                <FaCheckCircle style={{ color: '#10b981', fontSize: '38px', marginBottom: '10px' }} />
                <h4 style={{ margin: '0 0 6px', color: '#065f46' }}>Turf Slot Reserved!</h4>
                <p style={{ fontSize: '13px', color: '#047857', margin: '0 0 12px' }}>
                  Slot booked for <strong>{turfData.studentName}</strong> ({turfData.rollNo}) on {turfData.date} at {turfData.timeSlot}. Please report to Physical Dept 10 mins prior.
                </p>
                <button
                  className="sw-btn sw-btn-primary"
                  onClick={() => setTurfSuccess(false)}
                  style={{ fontSize: '12.5px', padding: '6px 14px' }}
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handleTurfSubmit}>
                <div className="sw-form-group">
                  <label><FaUser style={{ marginRight: '6px' }} /> Student Name</label>
                  <input
                    type="text"
                    className="sw-input"
                    placeholder="Enter full name"
                    value={turfData.studentName}
                    onChange={(e) => setTurfData({ ...turfData, studentName: e.target.value })}
                    required
                  />
                </div>

                <div className="sw-form-group">
                  <label><FaIdBadge style={{ marginRight: '6px' }} /> Roll Number</label>
                  <input
                    type="text"
                    className="sw-input"
                    placeholder="e.g. 23CSR045"
                    value={turfData.rollNo}
                    onChange={(e) => setTurfData({ ...turfData, rollNo: e.target.value })}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="sw-form-group">
                    <label>Sport</label>
                    <select
                      className="sw-select"
                      value={turfData.sport}
                      onChange={(e) => setTurfData({ ...turfData, sport: e.target.value })}
                    >
                      <option value="Football">7-a-side Football</option>
                      <option value="Box Cricket">Box Cricket</option>
                      <option value="Conditioning">Fitness Drills</option>
                    </select>
                  </div>

                  <div className="sw-form-group">
                    <label>Team Size</label>
                    <input
                      type="number"
                      className="sw-input"
                      min="2"
                      max="16"
                      value={turfData.teamSize}
                      onChange={(e) => setTurfData({ ...turfData, teamSize: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="sw-form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      className="sw-input"
                      value={turfData.date}
                      onChange={(e) => setTurfData({ ...turfData, date: e.target.value })}
                      required
                    />
                  </div>

                  <div className="sw-form-group">
                    <label><FaClock style={{ marginRight: '6px' }} /> Time Slot</label>
                    <select
                      className="sw-select"
                      value={turfData.timeSlot}
                      onChange={(e) => setTurfData({ ...turfData, timeSlot: e.target.value })}
                    >
                      <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                      <option value="06:00 PM - 07:00 PM">06:00 PM - 07:00 PM</option>
                      <option value="07:00 PM - 08:00 PM">07:00 PM - 08:00 PM (Floodlit)</option>
                      <option value="08:00 PM - 09:00 PM">08:00 PM - 09:00 PM (Floodlit)</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="sw-btn sw-btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                  Confirm Turf Booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ================= 4. PICKLEBALL COURTS WITH BOOKING FORM ================= */}
      <div className="sw-card" data-aos="fade-up">
        <div className="sw-section-header">
          <h2>
            <FaTableTennis style={{ marginRight: '8px', color: '#ef4444' }} />
            Pickleball Courts
          </h2>
          <p>Fast-paced, modern recreational racquet sport courts with tournament regulation nets</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div>
            <p style={{ lineHeight: '1.7', color: '#475569', fontSize: '15px' }}>
              Pickleball combines elements of tennis, badminton, and ping-pong into an accessible, energetic game. Kongu Engineering College is proud to offer 2 regulation acrylic all-weather pickleball courts equipped with paddle borrowing counters.
            </p>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
              <strong style={{ color: '#303877', display: 'block', marginBottom: '8px' }}>Equipment &amp; Borrowing:</strong>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b', lineHeight: '1.6' }}>
                Paddles and perforated balls are issued free of charge upon submission of a valid Student ID Card at the Sports Equipment Desk in the Indoor Complex.
              </p>
            </div>
          </div>

          {/* INTERACTIVE PICKLEBALL BOOKING FORM */}
          <div className="sw-form-card">
            <h3 style={{ margin: '0 0 15px', color: '#303877', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FaCalendarCheck style={{ color: '#ef4444' }} /> Book Pickleball Court
            </h3>

            {pickleSuccess ? (
              <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
                <FaCheckCircle style={{ color: '#10b981', fontSize: '38px', marginBottom: '10px' }} />
                <h4 style={{ margin: '0 0 6px', color: '#065f46' }}>Court Slot Reserved!</h4>
                <p style={{ fontSize: '13px', color: '#047857', margin: '0 0 12px' }}>
                  Court reserved for <strong>{pickleData.studentName}</strong> ({pickleData.rollNo}) on {pickleData.date} at {pickleData.timeSlot} ({pickleData.court}).
                </p>
                <button
                  className="sw-btn sw-btn-primary"
                  onClick={() => setPickleSuccess(false)}
                  style={{ fontSize: '12.5px', padding: '6px 14px' }}
                >
                  Book Another Slot
                </button>
              </div>
            ) : (
              <form onSubmit={handlePickleSubmit}>
                <div className="sw-form-group">
                  <label><FaUser style={{ marginRight: '6px' }} /> Student Name</label>
                  <input
                    type="text"
                    className="sw-input"
                    placeholder="Enter full name"
                    value={pickleData.studentName}
                    onChange={(e) => setPickleData({ ...pickleData, studentName: e.target.value })}
                    required
                  />
                </div>

                <div className="sw-form-group">
                  <label><FaIdBadge style={{ marginRight: '6px' }} /> Roll Number</label>
                  <input
                    type="text"
                    className="sw-input"
                    placeholder="e.g. 23CSR099"
                    value={pickleData.rollNo}
                    onChange={(e) => setPickleData({ ...pickleData, rollNo: e.target.value })}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="sw-form-group">
                    <label>Court</label>
                    <select
                      className="sw-select"
                      value={pickleData.court}
                      onChange={(e) => setPickleData({ ...pickleData, court: e.target.value })}
                    >
                      <option value="Court 1">Court 1 (East Wing)</option>
                      <option value="Court 2">Court 2 (West Wing)</option>
                    </select>
                  </div>

                  <div className="sw-form-group">
                    <label>Need Paddles?</label>
                    <select
                      className="sw-select"
                      value={pickleData.needEquipment}
                      onChange={(e) => setPickleData({ ...pickleData, needEquipment: e.target.value })}
                    >
                      <option value="Yes">Yes, Issue Paddles</option>
                      <option value="No">No, Bringing Own</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="sw-form-group">
                    <label>Date</label>
                    <input
                      type="date"
                      className="sw-input"
                      value={pickleData.date}
                      onChange={(e) => setPickleData({ ...pickleData, date: e.target.value })}
                      required
                    />
                  </div>

                  <div className="sw-form-group">
                    <label><FaClock style={{ marginRight: '6px' }} /> Time Slot</label>
                    <select
                      className="sw-select"
                      value={pickleData.timeSlot}
                      onChange={(e) => setPickleData({ ...pickleData, timeSlot: e.target.value })}
                    >
                      <option value="04:30 PM - 05:30 PM">04:30 PM - 05:30 PM</option>
                      <option value="05:30 PM - 06:30 PM">05:30 PM - 06:30 PM</option>
                      <option value="06:30 PM - 07:30 PM">06:30 PM - 07:30 PM (Floodlit)</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="sw-btn sw-btn-primary" style={{ width: '100%', marginTop: '8px' }}>
                  Confirm Pickleball Booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </StudentWelfareLayout>
  );
};

export default PhysicalWellbeing;
