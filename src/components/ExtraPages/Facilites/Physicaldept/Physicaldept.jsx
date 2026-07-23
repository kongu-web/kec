import React, { useState, useEffect } from "react";
import "./Physicaldept.css";
import Spinner from "../../../Spinner";

import achi2015 from "../../../../assets/docs/Sports/Achievements 2015-16.pdf";
import achi2016 from "../../../../assets/docs/Sports/Achievements 2016-17.pdf";
import achi2017 from "../../../../assets/docs/Sports/Achievements 2017-18.pdf";
import achi2018 from "../../../../assets/docs/Sports/Achievements 2018-19.pdf";
import achi2019 from "../../../../assets/docs/Sports/Achievements 2019-20.pdf";
import achi2021 from "../../../../assets/docs/Sports/Achievement_2021_2022.pdf";
import achi2022 from "../../../../assets/docs/Sports/Achievement_2022_23.pdf";
import achi2023 from "../../../../assets/docs/Sports/Achievement 2023-2024.pdf";
import achi2024 from "../../../../assets/docs/Sports/Achievement 2024-2025.pdf";
import Footer from "../../../HomePage/Footer/Footer";
import Navbar from "../../../HomePage/navbar/Navbar";
import staff1 from "../../../../assets/images/PhysicalDept/Staff/kkannan.webp";
import staff2 from "../../../../assets/images/PhysicalDept/Staff/Jeyaraman.webp";
import staff3 from "../../../../assets/images/PhysicalDept/Staff/vkannan.webp";
import staff4 from "../../../../assets/images/PhysicalDept/Staff/pavithra.webp";
import scroller1 from "../../../../assets/images/PhysicalDept/Scroller/basketball.webp";
import scroller2 from "../../../../assets/images/PhysicalDept/Scroller/dpe.webp";
import scroller3 from "../../../../assets/images/PhysicalDept/Scroller/gym.webp";
import scroller4 from "../../../../assets/images/PhysicalDept/Scroller/indoorstadium.webp";
import scroller5 from "../../../../assets/images/PhysicalDept/Scroller/indoorstadium_inside.webp";
import scroller6 from "../../../../assets/images/PhysicalDept/Scroller/kabadi.webp";
import scroller7 from "../../../../assets/images/PhysicalDept/Scroller/playground.webp";
import scroller8 from "../../../../assets/images/PhysicalDept/Scroller/tabletennis.webp";
import scroller9 from "../../../../assets/images/PhysicalDept/Scroller/track.webp";
import scroller10 from "../../../../assets/images/PhysicalDept/Scroller/volleyball.webp";
import scroller11 from "../../../../assets/images/PhysicalDept/Scroller/volleyball2.webp";

const staffMembers = [
  // {
  //   role: "Professor-Incharge",
  //   name: "Dr. K. Kannan, M.Tech, Ph.D",
  //   image: staff1,
  // },
  {
    role: "Director of Physical Education",
    name: "Dr. R. Jeyaraman, M.P.Ed, M.Phil, Ph.D",
    image: staff2,
  },
  {
    role: "Assistant Physical Director",
    name: "Mr. V. Kannan, M.P.Ed, M.Phil",
    image: staff3,
  },
  {
    role: "Assistant Physical Director",
    name: "Ms. D. Pavithra, M.P.Ed",
    image: staff4,
  },
];

const achievements = [
  { year: "2015-16", file: achi2015 },
  { year: "2016-17", file: achi2016 },
  { year: "2017-18", file: achi2017 },
  { year: "2018-19", file: achi2018 },
  { year: "2019-20", file: achi2019 },
  { year: "2021-22", file: achi2021 },
  { year: "2022-23", file: achi2022 },
  { year: "2023-24", file: achi2023 },
  { year: "2024-25", file: achi2024 },
];

const staticOutdoorFacilities = [
  { name: "Acupressure Walk Way", nos: "01" },
  { name: "Athletic Track - 400 MTS", nos: "01" },
  { name: "Ball Badminton with Flood Light", nos: "01" },
  { name: "Basketball Court with Flood Light", nos: "03" },
  { name: "Cricket Field", nos: "01" },
  { name: "Cricket Nets (Concrete)", nos: "02" },
  { name: "Football Field", nos: "01" },
  { name: "Hockey Field", nos: "01" },
  { name: "Handball Court", nos: "01" },
  { name: "Kabaddi Court with Flood Light", nos: "01" },
  { name: "Kho Kho Court", nos: "01" },
  { name: "Obstacle Race", nos: "01" },
  { name: "Roman Ring", nos: "01" },
  { name: "Tennikoit Court", nos: "03" },
  { name: "Tennis Clay Court with Flood Light", nos: "02" },
  { name: "Tennis Wall Practice", nos: "01" },
  { name: "Volleyball Court with Flood Light", nos: "03" }
];

const staticIndoorFacilities = [
  { name: "Badminton Court", nos: "03" },
  { name: "Table Tennis", nos: "06" }
];

const scrollerImages = [
  scroller1,
  scroller2,
  scroller3,
  scroller4,
  scroller5,
  scroller6,
  scroller7,
  scroller8,
  scroller9,
  scroller10,
  scroller11
];

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const Physicaldept = () => {
  const [activeSection, setActiveSection] = useState("Home");
  const [dynamicFacilities, setDynamicFacilities] = useState([]);
  const [dynamicGallery, setDynamicGallery] = useState([]);
  const [dynamicAchievements, setDynamicAchievements] = useState([]);

  const handleNavClick = (section) => {
    setActiveSection(section);
  };

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetch(`${API_URL}/kec/physical/facilities`)
      .then(res => res.json())
      .then(data => Array.isArray(data) && setDynamicFacilities(data))
      .catch(err => console.error("Error loading physical facilities:", err));

    fetch(`${API_URL}/kec/physical/gallery`)
      .then(res => res.json())
      .then(data => Array.isArray(data) && setDynamicGallery(data))
      .catch(err => console.error("Error loading physical gallery:", err));

    fetch(`${API_URL}/kec/physical/achievements`)
      .then(res => res.json())
      .then(data => Array.isArray(data) && setDynamicAchievements(data))
      .catch(err => console.error("Error loading physical achievements:", err));
  }, []);

  // Compute aligned outdoor and indoor facility lists
  const combinedOutdoor = [
    ...staticOutdoorFacilities,
    ...dynamicFacilities.filter(f => f.facility_type === 'outdoor').map(f => ({ name: f.facility_name, nos: f.nos }))
  ];

  const combinedIndoor = [
    ...staticIndoorFacilities,
    ...dynamicFacilities.filter(f => f.facility_type === 'indoor').map(f => ({ name: f.facility_name, nos: f.nos }))
  ];

  const facilityRowCount = Math.max(combinedOutdoor.length, combinedIndoor.length);

  // Compute achievements sorted with latest year FIRST (descending)
  const allAchievementsSorted = [
    ...dynamicAchievements.map(item => ({
      year: item.academic_year,
      file: item.pdf_url.startsWith('http') ? item.pdf_url : `${API_URL}${item.pdf_url}`
    })),
    ...achievements.map(item => ({
      year: item.year,
      file: item.file
    }))
  ].sort((a, b) => b.year.localeCompare(a.year, undefined, { numeric: true, sensitivity: 'base' }));

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="physical-wrapper">
        <h1 className="page-title">Department of Physical Education</h1>

        <nav className="physical-nav">
          {[
            "Home",
            "Facilities",
            "Activities Calendar",
            "Gallery",
            "Achievements",
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavClick(item)}
              className={`phy-nav-button ${
                activeSection === item ? "active" : ""
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {activeSection === "Home" && (
          <section className="physical-section" id="home">
            <p>
              The Department of Physical Education aims to instill the spirit of
              sportsmanship in technical students, helping them learn
              discipline, leadership, teamwork, and encouraging participation in
              sports and games to lead a healthy life. The department is
              well-equipped with all facilities for both indoor and outdoor
              games and events.
            </p>
            <p>
              Our college encourages students admitted under the sports quota by
              providing full free education along with free boarding and lodging
              for 15 students every year.
            </p>
            <p>
              To promote sports activities, we conduct the{" "}
              <strong>Kongu Trophy</strong> — a state-level inter-collegiate
              tournament in ten disciplines for both men and women. We also
              organize coaching camps for Badminton, Basketball, Tennis, Table
              Tennis, Volleyball, Football, Hockey, Kabaddi, and Athletics teams
              of our institution every year.
            </p>

            <h3> Highlights</h3>
            <div className="autoscroll-gallery">
              <div className="scroll-track">
                {scrollerImages.map((imgSrc, i) => (
                  <div className="scroll-image" key={i}>
                    <img src={imgSrc} alt={`Scroller ${i + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <h3>Vision</h3>
            <p>
              To strive for the centre of excellence in sports and to develop
              the overall personality of students for the country and beyond.
            </p>

            <h3>Mission</h3>
            <p>
              We are committed to promoting sports in the institution by
              providing excellent sports facilities and systematic coaching
              programs to bring out sports talents and make them physically and
              mentally strong engineering professionals ready to thrive in a
              competitive world.
            </p>

            <h3>Facilities Available</h3>
            <ul>
              <li>Indoor Stadium</li>
              <li>Basketball Court</li>
              <li>Volleyball Court</li>
              <li>Playground</li>
              <li>Track</li>
              <li>Gym</li>
            </ul>

            <h3>Staff</h3>
            <div className="staff-grid">
              {staffMembers.map((member, index) => (
                <div key={index} className="staff-card">
                  <div className="staff-image-container">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="staff-info">
                    <strong>{member.role}:</strong>
                    <p>{member.name}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3>Contact</h3>
            <p>
              <strong>Phone:</strong> 04294 226640
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:pd@kongu.ac.in">pd@kongu.ac.in</a>
            </p>
          </section>
        )}

        {activeSection === "Facilities" && (
          <section className="physical-section" id="facilities">
            <h2>Facilities</h2>

            <div className="facilities-table">
              <table>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Outdoor Facilities</th>
                    <th>Nos</th>
                    <th>Indoor Facilities</th>
                    <th>Nos</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: facilityRowCount }).map((_, i) => {
                    const outdoor = combinedOutdoor[i];
                    const indoor = combinedIndoor[i];
                    return (
                      <tr key={`fac-row-${i}`}>
                        <td>{i + 1}</td>
                        <td>{outdoor ? outdoor.name : ""}</td>
                        <td>{outdoor ? outdoor.nos : ""}</td>
                        <td>{indoor ? indoor.name : ""}</td>
                        <td>{indoor ? indoor.nos : ""}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="facilities-notes">
              <p>
                <strong>Total area of play field:</strong> 8 acres
              </p>
              <p>
                <strong>Total area of indoor stadium:</strong> 1002 sq. m
              </p>
              <p>
                <strong>
                  Flood Light Facilities (Volleyball, Basketball, Tennis,
                  Kabaddi & Ball Badminton)
                </strong>
              </p>
              <h3>Sports Facilities</h3>
              <ul>
                <li>Acupressure Walk</li>
                <li>Athletics</li>
                <li>Badminton Court</li>
                <li>Ball Badminton Court</li>
                <li>Basketball Court</li>
                <li>Basketball Court (Synthetic)</li>
                <li>Cricket Field</li>
                <li>Cricket Nets</li>
                <li>Football Field</li>
                <li>Handball Court</li>
                <li>Hockey Field</li>
                <li>Kabaddi Court</li>
                <li>Kho Kho Court</li>
                <li>Roman Ring</li>
                <li>Table Tennis</li>
                <li>Tennis Court</li>
                <li>Tennis Wall Practice</li>
                <li>Volleyball Court</li>
                <li>Fitness Centre</li>
              </ul>
            </div>
          </section>
        )}

        {activeSection === "Activities Calendar" && (
          <section id="activities-calendar" className="physical-section">
            <h2>Activities Calendar</h2>
            <div className="activities-table">
              <h3>Annual Activities</h3>
              <table>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Month</th>
                    <th>Activities</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>JUNE</td>
                    <td>
                      General practice for Anna University Zone sports
                      activities
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>JULY</td>
                    <td>
                      Selection trials for all the games and finalizing the team
                      members
                    </td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>AUGUST</td>
                    <td>
                      Anna University Zone Tournament participation & Inter
                      collegiate invitation tournament
                    </td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>SEPTEMBER</td>
                    <td>
                      KONGU TROPHY & Anna University Zone Tournament and
                      preparation of Anna University Inter zone Tournament
                    </td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>OCTOBER</td>
                    <td>Anna University Interzone Tournament</td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>NOVEMBER</td>
                    <td>Anna University Interzone Tournament</td>
                  </tr>
                  <tr>
                    <td>7</td>
                    <td>DECEMBER</td>
                    <td>
                      KONGU Alumni Trophy in Football, Hockey, Kho-Kho and
                      Invitation tournament preparation for CENTIES & Inter
                      University tournament
                    </td>
                  </tr>
                  <tr>
                    <td>8</td>
                    <td>JANUARY</td>
                    <td>CENTIES and Invitation tournaments</td>
                  </tr>
                  <tr>
                    <td>9</td>
                    <td>FEBRUARY</td>
                    <td>
                      CENTIES & Intramural activities for students & staff
                    </td>
                  </tr>
                  <tr>
                    <td>10</td>
                    <td>MARCH</td>
                    <td>
                      Intramural activities for students & staff and SPORTS DAY
                      celebrations
                    </td>
                  </tr>
                  <tr>
                    <td>11</td>
                    <td>APRIL</td>
                    <td>
                      Call for sports quota selection trials, ground maintenance
                      work (if any) and stock verification
                    </td>
                  </tr>
                  <tr>
                    <td>12</td>
                    <td>MAY</td>
                    <td>Sports quota selection trials</td>
                  </tr>
                </tbody>
              </table>

              <h3>Extramural Tournaments Organized</h3>
              <table>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Name of the Tournament</th>
                    <th>Month (Tentative)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Kongu Trophy (State Level)</td>
                    <td>Second Weekend of September</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Hockey Alumni Trophy (State Level)</td>
                    <td>December/February</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Football Alumni Trophy (State Level)</td>
                    <td>December/February</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>Kho-Kho Alumni Trophy (District Level)</td>
                    <td>December/February</td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>AUSB Zone Tournament (2 or 3 Games)</td>
                    <td>September or October</td>
                  </tr>
                </tbody>
              </table>

              <h3>Extramural Activities Participated</h3>
              <table>
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Name of the Tournament</th>
                    <th>Month (Tentative)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>AUSB Zone Tournament (District Level)</td>
                    <td>Last week of July to First Week of October</td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>AUSB Inter Zone Tournament (State Level)</td>
                    <td>September to December</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>
                      M.Kumarasamy Alumni (KITS), JCI Trophy, & KCT Trophy
                      (State Level)
                    </td>
                    <td>August</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>CENTIES (District Level)</td>
                    <td>Last Week of January & February</td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>M.Kumarasamy Trophy (State Level)</td>
                    <td>First Week of March</td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>PSG Tech Trophy (State Level)</td>
                    <td>Last Week of February</td>
                  </tr>
                  <tr>
                    <td>7</td>
                    <td>Kongu Arts College Trophy (District Level)</td>
                    <td>January</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activeSection === "Gallery" && (
          <section className="physical-gallery" id="gallery">
            <h2>Gallery</h2>
            <div className="gallery-grid">
              {/* Dynamic (Latest) Photos First */}
              {dynamicGallery.slice().reverse().map((item) => {
                const imgSrc = item.image_url.startsWith('http') ? item.image_url : `${API_URL}${item.image_url}`;
                return (
                  <div className="gallery-item" key={`dyn-gal-${item.id}`}>
                    <img src={imgSrc} alt={item.title || 'Physical Gallery'} />
                    <p>{item.title || 'Sports Achievement'}</p>
                  </div>
                );
              })}
              {/* Static Photos */}
              {[
                "All India Winner - Tennis",
                "Anna University OverAll Winner",
                "Athletic Zone Winner",
                "Badminton Inter Zone Runner",
                "Badminton Zone Runner",
                "Badminton Zone Winner",
                "Basketball Zone Winner",
                "Basketball Zone Winner",
                "Football Zone Third Position",
                "Handball Inter Zone Runner",
                "Handball Inter Zone Winner",
                "Handball MKCE Trophy Winner",
                "Handball Zone Winner",
                "Hockey Zone Winner",
                "KhoKho Zone Runner",
                "Table Tennis Inter Zone Runner",
                "Table Tennis Zone Winner",
                "Tennis Khelo India Winner",
                "Tennis Zone Winner",
                "Volleyball Zone and Inter Zone Winner",
                "Volleyball Zone Winner",
                "Kongu Trophy Chief Guest 2022",
                "Kongu Trophy Chief Guest 2023",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Kongu Trophy",
                "Sports Day",
                "Sports Day March Past",
                "Sports Day Events",
                "Sports Day",
              ].map((title, i) => (
                <div className="gallery-item" key={i}>
                  <img
                    src={require(`../../../../assets/images/PhysicalDept/Achievements/achievement-${
                      i + 1
                    }.webp`)}
                    alt={title}
                  />
                  <p>{title}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeSection === "Achievements" && (
          <div className="achievements-section">
            <h2>Achievements</h2>
            <div className="achievements-table">
              <table>
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Download</th>
                  </tr>
                </thead>
                <tbody>
                  {allAchievementsSorted.map((item, index) => (
                    <tr key={`ach-sorted-${index}`}>
                      <td>{item.year}</td>
                      <td>
                        <a href={item.file} target="_blank" rel="noopener noreferrer" className="download-btn">
                          Click Here
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Physicaldept;
