window.AKHIL_EXPRESS_DATA = (() => {
const STOPS = [
  {
    id: 0,
    stationName: "Thrissur · Profile",
    badge: "STOP 01 / 06",
    dates: "MA Museology (6th position) · Grade A-",
    title: "Akhil Thattaruparambil Jayan",
    summary:
      "Museologist and heritage researcher with an MA in Museology (6th position) and Individual Member of the International Council of Museums (ICOM).",
    ticker:
      "AKHIL THATTARUPARAMBIL JAYAN — Museologist | Archaeological & Heritage Research | Exhibitions & Collections | Conservation — Thrissur, Kerala, India",
    cvTab: "overview",
    sky: {
      top: "#ba2b00",
      high: "#c36423",
      mid: "#d29b4b",
      low: "#d9ba66",
      bottom: "#0b0e09"
    },
    seatShadow:
      "linear-gradient(125deg, rgba(255, 190, 95, 0.24) 0%, transparent 55%, rgba(0, 0, 0, 0.34) 100%)",
    sceneSvg: (p) => `
      <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(${(-p * 26).toFixed(1)}, 0)">
          <path d="M-40 280 L30 220 L110 220 L150 250 L210 212 L285 212 L330 245 L410 210 L510 210 L570 250 L680 230 L680 320 L-40 320 Z" fill="#121610" opacity="0.9"/>
          <path d="M275 245 V208 C275 182 325 182 325 208 V245 Z" fill="#1d241a" stroke="#f0c86d" stroke-width="1.5" stroke-opacity="0.55"/>
          <rect x="292" y="210" width="16" height="28" rx="8" fill="#f2ca6b" opacity="0.6"/>
          <path d="M120 225 Q116 175 104 148 M104 148 Q84 152 74 166 M104 148 Q122 140 136 154 M104 148 Q95 130 112 126" stroke="#10150e" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path d="M518 220 Q522 168 536 140 M536 140 Q515 144 502 158 M536 140 Q555 135 568 150 M536 140 Q542 120 524 118" stroke="#10150e" stroke-width="4" fill="none" stroke-linecap="round"/>
        </g>
        <circle cx="${(485 - p * 40).toFixed(1)}" cy="${(86 + p * 18).toFixed(1)}" r="28" fill="#ffe18c" opacity="0.72"/>
      </svg>
    `
  },
  {
    id: 1,
    stationName: "Pattanam · PAMA",
    badge: "STOP 02 / 06",
    dates: "Oct 2026 – Present",
    title: "Research Associate (Freelance) — PAMA Institute",
    summary:
      "Research early historic material (3rd century BCE to 5th century CE) related to Pattanam, Ernakulam district, and research the establishment of green archaeology and its relevance to early historic Kerala.",
    ticker:
      "Research Associate (Freelance), Oct 2026 – Present — PAMA Institute for the Advancement of Transdisciplinary Archaeological Sciences, Ernakulam, Kerala",
    cvTab: "experience",
    sky: {
      top: "#22364d",
      high: "#46637a",
      mid: "#a87e62",
      low: "#e0b377",
      bottom: "#0b0e09"
    },
    seatShadow:
      "linear-gradient(125deg, rgba(160, 210, 235, 0.2) 0%, transparent 55%, rgba(0, 0, 0, 0.35) 100%)",
    sceneSvg: (p) => `
      <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="0" y="218" width="640" height="102" fill="#0d171c" opacity="0.82"/>
        <path d="M0 232 H640 M40 246 H580 M90 260 H520" stroke="#e2bc7e" stroke-opacity="0.22" stroke-width="2" stroke-dasharray="28 16"/>
        <g transform="translate(${(16 - p * 22).toFixed(1)}, 0)">
          <rect x="360" y="64" width="210" height="132" rx="10" fill="rgba(12,18,22,0.72)" stroke="#5ee09b" stroke-width="1.5" stroke-opacity="0.65"/>
          <path d="M385 104 H545 M385 134 H545 M385 164 H545 M425 84 V182 M465 84 V182 M505 84 V182" stroke="#5ee09b" stroke-opacity="0.25" stroke-width="1"/>
          <path d="M432 100 C425 100 422 114 422 128 C422 146 432 158 432 168 H442 C442 158 452 146 452 128 C452 114 449 100 442 100 Z" fill="#d9895b" opacity="0.9"/>
          <path d="M423 108 C412 108 412 126 422 126 M451 108 C462 108 462 126 452 126" fill="none" stroke="#d9895b" stroke-width="2.5"/>
          <circle cx="500" cy="126" r="10" fill="#46c28f"/>
          <circle cx="500" cy="126" r="3" fill="#0d171c"/>
          <text x="385" y="92" fill="#9cf5b8" font-size="10" font-family="monospace">PATTANAM · 3RD C BCE – 5TH C CE</text>
        </g>
      </svg>
    `
  },
  {
    id: 2,
    stationName: "Vazhachal · Museum",
    badge: "STOP 03 / 06",
    dates: "Ongoing · Vazhachal Forest Division",
    title: "Vazhachal Forest Museum & Interpretation Centre",
    summary:
      "Took over the project to convert an Information Centre into a natural history museum, with nine volunteers. Produced the project proposal and a 20-chapter Detailed Project Report.",
    ticker:
      "Vazhachal Forest Museum & Interpretation Centre (Ongoing) — Vazhachal Forest Division, Thrissur District, Kerala — 20-chapter Detailed Project Report",
    cvTab: "projects",
    sky: {
      top: "#0e3322",
      high: "#22593c",
      mid: "#4f8c60",
      low: "#a7c98f",
      bottom: "#0b0e09"
    },
    seatShadow:
      "linear-gradient(125deg, rgba(110, 215, 145, 0.22) 0%, transparent 55%, rgba(0, 0, 0, 0.35) 100%)",
    sceneSvg: (p) => `
      <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0 190 Q120 120 260 175 T520 150 L640 175 V320 H0 Z" fill="#10291b" opacity="0.88"/>
        <g opacity="0.72" transform="translate(${(-p * 14).toFixed(1)}, 0)">
          <rect x="445" y="156" width="24" height="120" rx="6" fill="#d3f2df"/>
          <rect x="478" y="164" width="14" height="112" rx="5" fill="#bfe8cf"/>
          <ellipse cx="468" cy="272" rx="48" ry="10" fill="#e2f7ea" opacity="0.5"/>
        </g>
        <g transform="translate(${(28 - p * 18).toFixed(1)}, 0)">
          <polygon points="330,192 440,148 560,185 560,256 330,256" fill="#132219" stroke="#85e0a3" stroke-width="1.5"/>
          <rect x="355" y="194" width="60" height="50" fill="#2d5940" stroke="#a6f2be" stroke-width="1"/>
          <rect x="430" y="186" width="52" height="58" fill="#ffe18f" fill-opacity="0.22" stroke="#a6f2be" stroke-width="1"/>
          <rect x="494" y="194" width="46" height="50" fill="#2d5940" stroke="#a6f2be" stroke-width="1"/>
          <text x="352" y="140" fill="#b9f5cb" font-size="10" font-family="monospace">VAZHACHAL FOREST MUSEUM</text>
        </g>
      </svg>
    `
  },
  {
    id: 3,
    stationName: "Bengaluru · Pune",
    badge: "STOP 04 / 06",
    dates: "Jul 2026 – Present · Jan – Feb 2025",
    title: "Art Conservation & Museum Internships",
    summary:
      "Project Intern – Art Conservation at Acharya Shanti Sagar Foundation, Bengaluru, and Museum Intern at Deccan College Archaeology Museum, Pune.",
    ticker:
      "Project Intern – Art Conservation, Acharya Shanti Sagar Foundation, Bengaluru (Jul 2026 – Present) · Museum Intern, Deccan College Archaeology Museum, Pune (Jan – Feb 2025)",
    cvTab: "experience",
    sky: {
      top: "#2e3545",
      high: "#545d6e",
      mid: "#9e8682",
      low: "#d9b9a9",
      bottom: "#0b0e09"
    },
    seatShadow:
      "linear-gradient(125deg, rgba(235, 195, 180, 0.22) 0%, transparent 55%, rgba(0, 0, 0, 0.35) 100%)",
    sceneSvg: (p) => `
      <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="360,60 580,190 460,260 310,160" fill="rgba(255, 224, 175, 0.14)"/>
        <g transform="translate(${(10 - p * 18).toFixed(1)}, 0)">
          <rect x="372" y="88" width="168" height="122" rx="6" fill="#1d2226" stroke="#d9b9a9" stroke-width="2"/>
          <rect x="388" y="104" width="136" height="90" fill="#d8c3a5"/>
          <path d="M402 126 H506 M402 142 H492 M402 158 H500 M402 174 H470" stroke="#5c4738" stroke-width="2" stroke-linecap="round"/>
          <circle cx="${(430 + p * 68).toFixed(1)}" cy="146" r="24" fill="rgba(6, 255, 49, 0.12)" stroke="#06ff31" stroke-width="2"/>
          <line x1="${(448 + p * 68).toFixed(1)}" y1="164" x2="${(470 + p * 68).toFixed(1)}" y2="188" stroke="#06ff31" stroke-width="3" stroke-linecap="round"/>
          <text x="372" y="76" fill="#f3d6c8" font-size="10" font-family="monospace">EXAMINATION &amp; DOCUMENTATION</text>
        </g>
      </svg>
    `
  },
  {
    id: 4,
    stationName: "Kalady · Exhibits",
    badge: "STOP 05 / 06",
    dates: "Dec 2024 – Jan 2026",
    title: "Uṭuppum Uṭalum & Academic Exhibitions",
    summary:
      "Exhibition Lead – Uṭuppum Uṭalum: Dressed-Up Bodies in Kerala, Academic Exhibition: Evolution of Early Human Technology & Culture, National Level Workshop, and @museoexplorer.in.",
    ticker:
      "Exhibition Lead – Uṭuppum Uṭalum: Dressed-Up Bodies in Kerala (Dec 2024 – Mar 2025) · Evolution of Early Human Technology & Culture (Jun 2025 – Jan 2026) · @museoexplorer.in",
    cvTab: "projects",
    sky: {
      top: "#101933",
      high: "#1c335e",
      mid: "#2b6e9e",
      low: "#68c7e8",
      bottom: "#0b0e09"
    },
    seatShadow:
      "linear-gradient(125deg, rgba(104, 199, 232, 0.24) 0%, transparent 55%, rgba(0, 0, 0, 0.35) 100%)",
    sceneSvg: (p) => `
      <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="translate(${(12 - p * 20).toFixed(1)}, 0)">
          <rect x="348" y="92" width="102" height="142" rx="6" fill="rgba(13,20,34,0.82)" stroke="#68c7e8" stroke-width="1.5"/>
          <polygon points="366,102 432,102 418,195 380,195" fill="rgba(115, 224, 255, 0.16)"/>
          <path d="M385 128 L413 128 L420 185 L378 185 Z" fill="#e9e4d2" stroke="#d4af37" stroke-width="2"/>
          <line x1="379" y1="176" x2="419" y2="176" stroke="#d4af37" stroke-width="3"/>
          <rect x="466" y="92" width="102" height="142" rx="6" fill="rgba(13,20,34,0.82)" stroke="#68c7e8" stroke-width="1.5"/>
          <polygon points="484,102 550,102 536,195 498,195" fill="rgba(115, 224, 255, 0.16)"/>
          <path d="M517 124 C505 138 502 162 517 174 C532 162 529 138 517 124 Z" fill="#9fb2bd" stroke="#dce7ed" stroke-width="1.5"/>
          <text x="348" y="78" fill="#a8ebff" font-size="10" font-family="monospace">UṬUPPUM UṬALUM · @MUSEOEXPLORER.IN</text>
        </g>
      </svg>
    `
  },
  {
    id: 5,
    stationName: "Dubai · ICOM",
    badge: "STOP 06 / 06",
    dates: "11–17 Nov 2025 · Feb 2025 – Present",
    title: "27th ICOM General Conference & Memberships",
    summary:
      "Attended the 27th ICOM General Conference at Dubai World Trade Centre, UAE on 'The Future of Museums in Rapidly Changing Communities'. Individual Member (ICOM) & Student Volunteer (NSS).",
    ticker:
      "27th ICOM General Conference (11–17 Nov 2025), Dubai World Trade Centre, UAE · Individual Member, International Council of Museums (ICOM) · Student Volunteer (NSS)",
    cvTab: "memberships",
    sky: {
      top: "#19102b",
      high: "#432559",
      mid: "#87436b",
      low: "#d99282",
      bottom: "#0b0e09"
    },
    seatShadow:
      "linear-gradient(125deg, rgba(225, 150, 145, 0.22) 0%, transparent 55%, rgba(0, 0, 0, 0.35) 100%)",
    sceneSvg: (p) => `
      <svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="420" cy="68" r="1.5" fill="#fff" opacity="0.8"/>
        <circle cx="478" cy="52" r="1.8" fill="#fff" opacity="0.7"/>
        <circle cx="545" cy="84" r="1.4" fill="#fff" opacity="0.9"/>
        <circle cx="372" cy="94" r="1.3" fill="#fff" opacity="0.65"/>
        <g transform="translate(${(14 - p * 22).toFixed(1)}, 0)">
          <path d="M350 255 V165 H382 V255 M396 255 V132 L414 96 L432 132 V255 M448 255 V152 H488 V255 M504 255 V178 H545 V255" fill="#171224" stroke="#e8a798" stroke-width="1.2" stroke-opacity="0.6"/>
          <circle cx="515" cy="112" r="24" fill="rgba(6, 255, 49, 0.1)" stroke="#06ff31" stroke-width="1.5"/>
          <ellipse cx="515" cy="112" rx="10" ry="24" fill="none" stroke="#06ff31" stroke-width="1.1"/>
          <line x1="491" y1="112" x2="539" y2="112" stroke="#06ff31" stroke-width="1.1"/>
          <text x="350" y="76" fill="#f5c6ba" font-size="10" font-family="monospace">27TH ICOM GENERAL CONFERENCE · DUBAI</text>
        </g>
      </svg>
    `
  }
];

const CV_SECTIONS = {
  overview: `
    <section class="cv-section-card">
      <h3>PROFILE</h3>
      <p>
        Museologist and heritage researcher with an MA in Museology (6th position) and Individual Member of the International Council of Museums (ICOM). Leads projects from concept to delivery across exhibition development, collections documentation, conservation of tangible cultural heritage across materials, and archaeological research on early historic Kerala, including green archaeology. Plans projects within defined budgets, coordinates volunteers and fundraising, and combines curatorial work with graphic design, 3D visualisation and video content for public audiences.
      </p>
    </section>

    <section class="cv-section-card">
      <h3>KEY SKILLS</h3>
      <ul>
        <li><strong>Museum and heritage:</strong> Collections management and documentation; exhibition development, programming and delivery; gallery interpretation; community engagement and outreach; museum accessibility; archaeological and historical collections</li>
        <li><strong>Management:</strong> Project planning and coordination; exhibition leadership; budget and revenue planning; fundraising; partnership building; government liaison; proposal and project report writing; volunteers</li>
        <li><strong>Conservation:</strong> Preventive and remedial care of tangible cultural heritage: paintings, paper and manuscripts, textiles, metals, ceramics and glass, wood, archaeological and natural history objects; conservation records; research into materials and techniques</li>
        <li><strong>Digital heritage and creative:</strong> Digitisation; digital documentation; 3D visualisation; print and digital design; photography; video editing; digital storytelling; social media and YouTube content; AI-assisted research</li>
        <li><strong>Research, publication and interpretation:</strong> Primary and secondary source research; dissertation and field research; catalogue production; interpretive and academic writing</li>
        <li><strong>Tools and software:</strong> Microsoft Office (including Excel for budgeting); Google Workspace; ChatGPT; Claude; Canva; Adobe Photoshop, Illustrator or InDesign; collections database software; Three.js (interactive 3D); Python with Pillow (posters and images)</li>
      </ul>
    </section>
  `,

  education: `
    <section class="cv-section-card">
      <div class="cv-meta"><strong>MA Museology</strong><span>Jun 2024 – Apr 2026</span></div>
      <p><em>Sree Sankaracharya University of Sanskrit, Kalady, Kerala (Centre for Museum Studies)</em></p>
      <ul>
        <li>Secured 6th position in the programme; Grade A-.</li>
        <li>Dissertation: "From Theory to Practice: The Emergence of Professional Pathways and Employability in Contemporary Heritage Practices."</li>
        <li>Fieldwork at Keralam Museum of History and Heritage; Kerala Council for Historical Research.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>BA History</strong><span>Aug 2020 – Mar 2023</span></div>
      <p><em>Mahatma Gandhi University, Kottayam, Kerala</em></p>
      <ul>
        <li>Grade B+.</li>
        <li>Undergraduate project: "A Study on History and Livelihood of People with Reference to Athirappilly Grama Panchayath."</li>
      </ul>
    </section>
  `,

  experience: `
    <section class="cv-section-card">
      <div class="cv-meta"><strong>Research Associate (Freelance)</strong><span>Oct 2026 – Present</span></div>
      <p><em>PAMA Institute for the Advancement of Transdisciplinary Archaeological Sciences, Ernakulam, Kerala</em></p>
      <ul>
        <li>Research early historic material (3rd century BCE to 5th century CE) related to Pattanam, Ernakulam district.</li>
        <li>Research the establishment of green archaeology and its relevance to early historic Kerala.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Project Intern – Art Conservation</strong><span>Jul 2026 – Present</span></div>
      <p><em>Acharya Shanti Sagar Foundation, Bengaluru, Karnataka</em></p>
      <ul>
        <li>Assist with examination, documentation and treatment of artworks under professional technical guidance.</li>
        <li>Research conservation materials and techniques; prepare project materials, tools and work areas.</li>
        <li>Use digital tools to maintain conservation records and support project documentation.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Technical Associate (Freelance)</strong><span>Jun 2020 – Present</span></div>
      <p><em>Seagull Security Systems &amp; Networking, Thrissur, Kerala</em></p>
      <ul>
        <li>Installed and maintained CCTV and networking systems; carried out troubleshooting and optimisation.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Sales &amp; Marketing Intern</strong><span>Aug 2026 – Sep 2026</span></div>
      <p><em>IndusInd Bank, Chalakudy, Kerala</em></p>
      <ul>
        <li>Supported lead generation, customer acquisition and product promotion.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Museum Intern</strong><span>Jan 2025 – Feb 2025</span></div>
      <p><em>Deccan College Archaeology Museum, Pune, Maharashtra</em></p>
      <ul>
        <li>Catalogued and documented archaeological and historical collections, supporting exhibition planning.</li>
        <li>Wrote interpretive content for the Art and Architecture gallery and supported visitor engagement.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Delivery Partner (Part-time)</strong><span>Jul 2020 – Jan 2025</span></div>
      <p><em>Zomato, Chalakudy, Kerala</em></p>
      <ul>
        <li>Completed app-based deliveries on time, maintaining order accuracy and customer communication.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Customer Service Executive</strong><span>Oct 2023 – Jan 2024</span></div>
      <p><em>Incheon Kia, Aluva, Kerala</em></p>
      <ul>
        <li>Handled customer support, technical assistance and account-related service in a fast-paced environment.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Customer Care Executive</strong><span>May 2023 – Sep 2023</span></div>
      <p><em>Allset Business Solutions (BPO), Chennai, Tamil Nadu</em></p>
      <ul>
        <li>Provided customer care and technical support; assisted with account management and financial analysis.</li>
        <li>Built communication and problem-solving skills through daily customer support and technical assistance.</li>
      </ul>
    </section>
  `,

  projects: `
    <section class="cv-section-card">
      <div class="cv-meta"><strong>Vazhachal Forest Museum &amp; Interpretation Centre</strong><span>Ongoing</span></div>
      <p><em>Vazhachal Forest Division, Thrissur District, Kerala</em></p>
      <ul>
        <li>Took over the project to convert an Information Centre into a natural history museum, with nine volunteers.</li>
        <li>Produced the project proposal and a 20-chapter Detailed Project Report (exhibit programming, biophilic design, AV systems, revenue framework and phased implementation).</li>
        <li>Seeking departmental approval for the project from the Range Officer, Charpa Range.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Content Creator – Digital Museum Content</strong><span>Ongoing</span></div>
      <p><em>@museoexplorer.in</em></p>
      <ul>
        <li>Create museum-focused educational content, including short-form reels and YouTube videos, to raise public awareness of heritage.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>National Level Workshop – "Crafting the Ideas of University Museum"</strong><span>22–23 Jan 2026</span></div>
      <p><em>Sree Sankaracharya University of Sanskrit, Kalady, Kerala (Centre for Museum Studies)</em></p>
      <ul>
        <li>Co-organised the two-day national-level workshop, held at the university's Language Block.</li>
        <li>Created the workshop flyers, flex banner and participation certificates.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Academic Exhibition: "Evolution of Early Human Technology &amp; Culture"</strong><span>Jun 2025 – Jan 2026</span></div>
      <p><em>Sree Sankaracharya University of Sanskrit, Kalady, Kerala (Centre for Museum Studies)</em></p>
      <ul>
        <li>Developed an exhibition narrative spanning the Palaeolithic to Early Historic periods, translating archaeological research into accessible content.</li>
        <li>Developed the exhibition independently, from start to finish.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Exhibition Lead – Uṭuppum Uṭalum: Dressed-Up Bodies in Kerala</strong><span>Dec 2024 – Mar 2025</span></div>
      <p><em>Sree Sankaracharya University of Sanskrit, Kalady, Kerala (Centre for Museum Studies)</em></p>
      <ul>
        <li>Led an annual thematic exhibition on dress, adornment and material heritage, from concept to installation.</li>
        <li>Contributed to all interpretive content and produced the print and digital design suite.</li>
        <li>Coordinated logistics, volunteers and fundraising within a five-day installation window.</li>
      </ul>
    </section>
  `,

  memberships: `
    <section class="cv-section-card">
      <div class="cv-meta"><strong>27th ICOM General Conference</strong><span>11–17 Nov 2025</span></div>
      <p><em>International Council of Museums (ICOM), Dubai World Trade Centre, UAE</em></p>
      <ul>
        <li>Attended the conference on "The Future of Museums in Rapidly Changing Communities", the inaugural ICOM General Conference in the Middle East, North Africa and South Asia (MEASA) region.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Individual Member</strong><span>Feb 2025 – Present</span></div>
      <p><em>International Council of Museums (ICOM)</em></p>
      <ul>
        <li>Networked with museum professionals and shared information within the ICOM community.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <div class="cv-meta"><strong>Student Volunteer</strong><span>Jun 2018 – Present</span></div>
      <p><em>National Service Scheme (NSS)</em></p>
      <ul>
        <li>Volunteer in community-service activities, including regular and virtual NSS camps.</li>
      </ul>
    </section>

    <section class="cv-section-card">
      <h3>LANGUAGES</h3>
      <p>Malayalam (mother tongue); English (C1); Hindi, French, German and Tamil (B1)</p>
    </section>

    <section class="cv-section-card">
      <h3>REFERENCES</h3>
      <p>Available on request</p>
    </section>
  `
};

return { STOPS, CV_SECTIONS };
})();
