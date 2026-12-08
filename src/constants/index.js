export const MENU_ITEMS = [
  { name: "Partners", id: "supported-by" },
  // { name: "Why", id: "why" },
  // { name: "Tour", id: "tours" },
  { name: "Speakers", id: "speakers" },
  { name: "Event Formats", id: "event-formats" },
  { name: "Agenda", id: "agenda" },
  { name: "Location", id: "location" },
  { name: "Contact", id: "contact" },
];

export const BRAND_LOGO = "/images/brand-logo/nexus-green.svg";
export const BRAND_LOGO_WHITE = "/images/brand-logo/nexus-teh-white.svg";
export const SPEED_PARTNERS_MARQUEE = 300000; // kecepatan scroll (ms)
export const LINK_REGISTER =
  "https://event.thetehgroup.com/-nexus-indonesia-2026/overview?token=ZT1jNTU3N2JiMy0wOTJkLTRjNjUtODIyNi0zMjUzODEwNDE4NGUmcmM9MUVFU0JEQkRQQg%3d%3d";

export const VIP_REGISTRATION_URL =
  "https://event.thetehgroup.com/nexus-indonesia-2027/overview?token=ZT0zNjczM2RmYi1iNjVlLTQzMmMtYjVmZi03YTk4ZDExZDQxMGYmcmM9VjhYNDZEWVI1MQ%3d%3d";

export const CONFERENCE_ONLY_REGISTRATION_URL =
  "https://event.thetehgroup.com/nexus-indonesia-2027-conference/overview?token=ZT1iZjE5N2VmYS05NTc1LTRiODUtOTgzNS02NWY0MzlkNTI1NTUmcmM9VTJJNUoyM0VNUg%3d%3d";

export const TICKET_OPTIONS = [
  {
    id: "vip",
    eyebrow: "Premium access",
    title: "VIP",
    copy: "Priority access and the full Nexus Indonesia 2027 experience.",
    href: VIP_REGISTRATION_URL,
  },
  {
    id: "conference-only",
    eyebrow: "Conference pass",
    title: "Conference Only",
    copy: "Access to the full-day conference program.",
    href: CONFERENCE_ONLY_REGISTRATION_URL,
  },
];
export const TEASER_URL =
  "https://cyberattack-event.com/wp-content/uploads/2024/10/CA-MY-EVENT-DRAFT-2.mp4";

export const TEASER_URL_2 =
  "https://cyberattack-event.com/wp-content/uploads/2024/03/Cyberattack-Nexus_3-1.mp4";

export const GALLERY = [
  { src: "/images/gallery/ev1.png", alt: "Keynote session" },
  { src: "/images/gallery/ev2.png", alt: "Panel discussion" },
  { src: "/images/gallery/ev3.png", alt: "Live demo" },
  { src: "/images/gallery/ev4.png", alt: "Networking session" },
  { src: "/images/gallery/ev5.png", alt: "Audience engagement" },
  { src: "/images/gallery/ev6.png", alt: "Closing remarks" },
];

export const GALLERY_ID = [
  { src: "/images/gallery/id1.png", alt: "Indonesia 1" },
  { src: "/images/gallery/id2.png", alt: "Indonesia 2" },
  { src: "/images/gallery/id3.png", alt: "Indonesia 3" },
  { src: "/images/gallery/id4.png", alt: "Indonesia 4" },
  { src: "/images/gallery/id5.png", alt: "Indonesia 5" },
  { src: "/images/gallery/id6.png", alt: "Indonesia 6" },
  { src: "/images/gallery/id7.png", alt: "Indonesia 7" },
  { src: "/images/gallery/id8.png", alt: "Indonesia 8" },
];

export const GALLERY_SG = [
  { src: "/images/gallery/sg1.png", alt: "Singapore 1" },
  { src: "/images/gallery/sg2.png", alt: "Singapore 2" },
  { src: "/images/gallery/sg3.png", alt: "Singapore 3" },
];

export const GALLERY_CN = [
  { src: "/images/gallery/hk1.png", alt: "Hong Kong 1" },
  { src: "/images/gallery/hk2.png", alt: "Hong Kong 2" },
  { src: "/images/gallery/hk3.png", alt: "Hong Kong 3" },
  { src: "/images/gallery/hk4.png", alt: "Hong Kong 4" },
  { src: "/images/gallery/hk5.png", alt: "Hong Kong 5" },
  { src: "/images/gallery/hk6.png", alt: "Hong Kong 6" },
];

export const GALLERY_MY = [
  { src: "/images/gallery/my1.png", alt: "Malaysia 1" },
  { src: "/images/gallery/my2.png", alt: "Malaysia 2" },
  { src: "/images/gallery/my3.png", alt: "Malaysia 3" },
  { src: "/images/gallery/my4.png", alt: "Malaysia 4" },
  { src: "/images/gallery/my5.png", alt: "Malaysia 5" },
  { src: "/images/gallery/my6.png", alt: "Malaysia 6" },
  { src: "/images/gallery/my7.png", alt: "Malaysia 7" },
  { src: "/images/gallery/my8.png", alt: "Malaysia 8" },
];

export const GALLERY_COLLAB = [
  { src: "/images/gallery/co1.png", alt: "Collaboration 1" },
  { src: "/images/gallery/co2.png", alt: "Collaboration 2" },
  { src: "/images/gallery/co3.png", alt: "Collaboration 3" },
  { src: "/images/gallery/co4.png", alt: "Collaboration 4" },
  { src: "/images/gallery/co5.png", alt: "Collaboration 5" },
  { src: "/images/gallery/co6.png", alt: "Collaboration 6" },
];

export const TOUR_CITIES = [
  {
    city: "Jakarta",
    date: "February 4, 2026",
    country: "Indonesia",
    attendees: "400+",
    gradient: "from-brand-500 to-tech-green-600",
    position: { top: "55%", left: "65%" },
    gallery: GALLERY_ID,
    pattern: "/images/pattern/jakarta.webp",
  },
  {
    city: "Singapore",
    date: "March 11, 2026",
    country: "Singapore",
    attendees: "400+",
    gradient: "from-red-500 to-pink-600",
    position: { top: "45%", left: "70%" },
    gallery: GALLERY_SG,
    pattern: "/images/pattern/singapore.webp",
  },
  {
    city: "Manila",
    date: "April 9, 2026",
    country: "Philippines",
    attendees: "400+",
    gradient: "from-yellow-500 to-orange-600",
    position: { top: "35%", left: "75%" },
    gallery: GALLERY,
    pattern: "/images/pattern/manila.webp",
  },
  {
    city: "Ho Chi Minh",
    date: "May 6, 2026",
    country: "Vietnam",
    attendees: "400+",
    gradient: "from-indigo-500 to-purple-600",
    position: { top: "35%", left: "65%" },
    gallery: GALLERY_COLLAB,
    pattern: "/images/pattern/hochiminh.webp",
  },
  {
    city: "Kuala Lumpur",
    date: "June 10, 2026",
    country: "Malaysia",
    attendees: "400+",
    gradient: "from-emerald-500 to-teal-600",
    position: { top: "50%", left: "62%" },
    gallery: GALLERY_MY,
    pattern: "/images/pattern/malaysia.webp",
  },
  {
    city: "Bangkok",
    date: "June 25, 2026",
    country: "Thailand",
    attendees: "400+",
    gradient: "from-blue-500 to-cyan-600",
    position: { top: "40%", left: "68%" },
    gallery: GALLERY_COLLAB,
    pattern: "/images/pattern/thailand.webp",
  },
  {
    city: "Shenzhen",
    date: "July 10, 2026",
    country: "China",
    attendees: "400+",
    gradient: "from-purple-500 to-pink-600",
    position: { top: "40%", left: "60%" },
    gallery: GALLERY_CN,
    pattern: "/images/pattern/shenzhen.webp",
  },
];

export const PARTNERS = [
  {
    src: "/images/sponsors/LMNTRIX.webp",
    alt: "LMNTRIX",
    url: "https://lmntrix.com/",
  },
  {
    src: "/images/sponsors/XTREMAX.webp",
    alt: "Xtremax",
    url: "https://www.xtremax.com/",
  },
  {
    src: "/images/sponsors/TrendMicro.webp",
    alt: "TrendMicro",
    url: "https://www.trendmicro.com/",
  },
  {
    src: "/images/sponsors/ProofPoint.webp",
    alt: "ProofPoint",
    url: "https://www.proofpoint.com/",
  },
  {
    src: "/images/sponsors/CleanStart.webp",
    alt: "Clean Start",
    url: "https://www.cleanstart.com/",
  },
  {
    src: "/images/sponsors/OrcaSecurity.webp",
    alt: "Orca Security",
    url: "https://orca.security",
  },
  {
    src: "/images/sponsors/Tanium.webp",
    alt: "Tanium",
    url: "https://www.tanium.com/",
  },
  {
    src: "/images/sponsors/Semperis.webp",
    alt: "Semperis",
    url: "https://www.semperis.com/",
  },
  {
    src: "/images/sponsors/TelinPro.webp",
    alt: "Telin Pro",
    url: "https://www.telin.net/en",
  },
  {
    src: "/images/sponsors/Equinix.webp",
    alt: "Equinix",
    url: "https://www.equinix.com/",
  },
  {
    src: "/images/sponsors/Datadog.webp",
    alt: "Datadog",
    url: "https://www.datadoghq.com/",
  },
  {
    src: "/images/sponsors/Tictag.webp",
    alt: "Tigtag",
    url: "https://www.tictag.io/id/",
  },
  {
    src: "/images/sponsors/Ofisgate.webp",
    alt: "Ofisgate",
    url: "https://ofisgate.com/",
  },
];

export const EVENT_FORMAT_GALLERY = {
  oneOnOne: [
    { src: "/images/event-formats/one-on-one.jpg", alt: "One-on-one meeting setup" },
    { src: "/images/event-formats/one-on-one-2.jpg", alt: "Expert consultation session" },
    { src: "/images/event-formats/one-on-one-3.jpg", alt: "Expert consultation session" },
  ],
  liveDemo: [
    { src: "/images/event-formats/live-demo-1.jpg", alt: "Live demonstration session" },
    { src: "/images/event-formats/live-demo-2.jpg", alt: "Product showcase" },
    { src: "/images/event-formats/live-demo-3.jpg", alt: "Technical demo" },
  ],
  workshop: [
    { src: "/images/event-formats/workshop-1.jpg", alt: "Interactive workshop" },
    { src: "/images/event-formats/workshop-2.jpg", alt: "Group activity" },
    { src: "/images/event-formats/workshop-3.jpg", alt: "Hands-on session" },
  ],
  conference: [
    { src: "/images/event-formats/conference-1.jpg", alt: "Keynote Speaker" },
    { src: "/images/event-formats/conference-2.jpg", alt: "Panel Discussion" },
    { src: "/images/event-formats/conference-3.jpg", alt: "Fireside Chat" },
  ],
  exhibition: [
    { src: "/images/event-formats/exhibition-1.jpg", alt: "Exhibition hall" },
    { src: "/images/event-formats/exhibition-2.jpg", alt: "Exhibition hall" },
    { src: "/images/event-formats/exhibition-3.jpg", alt: "Exhibition hall" },
  ],
};

export const SUPPORTED_BY = [
  // Add government logos here
  // Example structure:
  {
    src: "/images/supports/BPK-RI.webp",
    alt: "Badan Pengawas Keuangan Republik Indonesia (BPK RI)",
    url: "https://www.bpk.go.id/",
  },
  {
    src: "/images/supports/OJK.webp",
    alt: "Otoritas Jasa Keuangan (OJK)",
    url: "https://www.ojk.go.id/",
  },
  {
    src: "/images/supports/BSSN.webp",
    alt: "Badan Siber dan Sandi Negara (BSSN)",
    url: "https://www.bssn.go.id/",
  },
  {
    src: "/images/supports/Kementerian-Investasi-dan-Hilirisasi.webp",
    alt: "Kementrian Investasi dan Hilirisasi",
    url: "https://bkpm.go.id/",
  },
  {
    src: "/images/supports/KADIN-Indonesia.webp",
    alt: "Kamar Dagang dan Industri (KADIN) Indonesia",
    url: "https://kadin.id/",
  },
];

export const LOCATION_DATA = {
  title: "The Tribrata Hotel & Convention Center",
  address:
    "Jl. Darmawangsa Raya, Pulo, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12160",
  date: "24 March 2027",
  // room: "The Opus Grand Ballroom", // Set once the exact 2027 room allocation is confirmed
  images: [
    {
      src: "/images/venue/tribrata-exterior.webp",
      alt: "The Tribrata Hotel & Convention Center - Exterior Facade",
      label: "Exterior",
      title: "The Tribrata Darmawangsa",
    },
    {
      src: "/images/venue/tribrata-ballroom.webp",
      alt: "The Tribrata Hotel & Convention Center - The Opus Grand Ballroom",
      label: "Grand Ballroom",
      title: "The Opus Grand Ballroom",
    },
    {
      src: "/images/venue/tribrata-foyer.webp",
      alt: "The Tribrata Hotel & Convention Center - Pre-Function Grand Foyer",
      label: "Grand Foyer",
      title: "Pre-Function Colonnade",
    },
    {
      src: "/images/venue/tribrata-aerial.webp",
      alt: "The Tribrata Hotel & Convention Center - Aerial View",
      label: "Aerial View",
      title: "Darmawangsa, South Jakarta",
    },
    {
      src: "/images/venue/tribrata-meeting-room.webp",
      alt: "The Tribrata Hotel & Convention Center - Conference and Meeting Room",
      label: "Meeting Space",
      title: "Conference & Breakout Rooms",
    },
  ],
  googleMapsUrl: "https://maps.app.goo.gl/XBrrwszwC9CQQDEP7",
  additionalInfo: "Parking available on-site. Free Wi-Fi provided.",
};

export const EMAIL = "hello@thetehgroup.com";
export const MAILTO_URL = `mailto:${EMAIL}?subject=Become a Sponsor Nexus 2026&body=Hello, I am interested in becoming a sponsor for Nexus 2026 event. Could we discuss further details about the event? `;
export const PHONE_WHATSAPP = "+852 68019775";
export const WHATSAPP_MESSAGE =
  "Hi Nexus Team,\nI'm interested in joining as a sponsor for Nexus. Could we discuss the available sponsorship packages and next steps? Thank you!";

/* 2027 speaker lineup - 27 speakers.
   Headshots live in public/images/speakers/2027/.
   Per client note, Uli Agustina (OJK) and Yudhi Dwi Cahyono (Bank BRI)
   headshots are excluded pending institutional permission; cards and agenda
   avatars fall back to initials until approved. */
export const SPEAKERS = [
  {
    id: 1, // Opening - headshot excluded pending OJK permission
    fullName: "Uli Agustina",
    jobTitle: "Kepala Departemen Pengawasan Inovasi Teknologi Sektor Keuangan, Aset Keuangan Digital & Aset Kripto",
    company: "OJK",
  },
  {
    id: 2, // Keynote
    fullName: "Setiaji",
    jobTitle: "Director of Information Technology",
    company: "BPJS Kesehatan",
    image: "/images/speakers/2027/Setiaji.png",
  },
  {
    id: 3, // Moderator
    fullName: "Pitra Saputra",
    jobTitle: "Head of Data Management",
    company: "Allo Bank",
    image: "/images/speakers/2027/Pitra Saputra.png",
  },
  {
    id: 4, // Panelist
    fullName: "Hendy Gunawan",
    jobTitle: "Enterprise Data Governance and Data Protection Division Head",
    company: "Bank Sinarmas",
    image: "/images/speakers/2027/Hendy Gunawan.png",
  },
  {
    id: 5, // Panelist
    fullName: "Suhelmy Syaifuddin",
    jobTitle: "VP - Head of Data Analytics & AI ML",
    company: "Indosat",
    image: "/images/speakers/2027/Suhelmy Syaifuddin.png",
  },
  {
    id: 6, // Panelist - headshot excluded pending BRI permission
    fullName: "Yudhi Dwi Cahyono",
    jobTitle: "Department Head of Data & AI Governance",
    company: "Bank BRI",
  },
  {
    id: 7, // Moderator
    fullName: "Rickent Putra Haki",
    jobTitle: "Vice President of Technology",
    company: "InJourney Hospitality",
    image: "/images/speakers/2027/Rickent Putra Haki.png",
  },
  {
    id: 8, // Fireside
    fullName: "Siauw Yohanes Darmawan",
    jobTitle: "Sr. GM IT",
    company: "Combiphar",
    image: "/images/speakers/2027/Siaw Yohanes Darmawan.png",
  },
  {
    id: 9, // Moderator
    fullName: "Varuna De Wass Gunawardena",
    jobTitle: "Head of IT",
    company: "Agrinesia Raya",
    image: "/images/speakers/2027/Varuna De Wass Gunawardena.png",
  },
  {
    id: 10, // Panelist
    fullName: "Rajesh Grover",
    jobTitle: "Group Chief Digital & Technology Officer",
    company: "Domino's Pizza Indonesia",
    image: "/images/speakers/2027/Rajesh Grover.png",
  },
  {
    id: 11, // Panelist
    fullName: "Dify Purba",
    jobTitle: "Head of Digital & AI Strategy",
    company: "JEC Eye Hospitals and Clinics",
    image: "/images/speakers/2027/Dify Purba.png",
  },
  {
    id: 12, // Moderator
    fullName: "Jerry Pratama Hakim",
    jobTitle: "Head of Information Technology",
    company: "KPN Corp",
    image: "/images/speakers/2027/Jerry Pratama Hakim.png",
  },
  {
    id: 13, // Panelist
    fullName: "Yoke Susatyo",
    jobTitle: "Trusted Adviser to Business Support Director",
    company: "Pertamina",
    image: "/images/speakers/2027/Yoke Susatyo.png",
  },
  {
    id: 14, // Panelist
    fullName: "Joseph L",
    jobTitle: "IT and Digital Transformation Director",
    company: "PT Darma Henwa",
    image: "/images/speakers/2027/Joseph Lembayung.png",
  },
  {
    id: 15, // Moderator
    fullName: "Erwin Susilo",
    jobTitle: "Head of Digital Transformation",
    company: "PT Sinar Mitra Sepadan Finance (SMSFinance)",
    image: "/images/speakers/2027/Erwin Susilo.png",
  },
  {
    id: 16, // Panelist
    fullName: "Andreas Tanadi",
    jobTitle: "Head, Business Transformation",
    company: "MSIG",
    image: "/images/speakers/2027/Andreas Tanadi.png",
  },
  {
    id: 17, // Panelist
    fullName: "Rachmadi Gustrian",
    jobTitle: "Chief Transformation",
    company: "IFG",
    image: "/images/speakers/2027/Rachmadi Gustrian.png",
  },
  {
    id: 18, // Panelist
    fullName: "Henri H.",
    jobTitle: "Senior Vice President - Head of Strategic Transformation, Cybersecurity & AI GRC Enthusiast",
    company: "Adira Finance",
    image: "/images/speakers/2027/Henry H..png",
  },
  {
    id: 19, // Presentation 1 - company cell literally "BUMN" (generic), flagged for the client to name the actual institution
    fullName: "Nikson Putra",
    jobTitle: "Information Security Division Head (SVP)",
    company: "BUMN",
    image: "/images/speakers/2027/Nikson Putra.png",
  },
  {
    id: 20, // Presentation 2
    fullName: "Guntur Pratomo",
    jobTitle: "CISO",
    company: "Bank Sinarmas",
    image: "/images/speakers/2027/Guntur Pratomo.png",
  },
  {
    id: 21, // Presentation 3
    fullName: "Sachunaden Prabhu",
    jobTitle: "CISO",
    company: "Bank Sahabat Sampoerna",
    image: "/images/speakers/2027/Sachunaden Prabhu.png",
  },
  {
    id: 22, // Presentation 4
    fullName: "Ridwan Santoso",
    jobTitle: "IT Security Operations Department Head",
    company: "Allo Bank",
    image: "/images/speakers/2027/Ridwan Santoso.png",
  },
  {
    id: 23, // Presentation 5
    fullName: "Anas Dwi Vidianto",
    jobTitle: "Cloud Cybersecurity & Operation Division Head",
    company: "Astra International",
    image: "/images/speakers/2027/Anas Dwi Vidianto.png",
  },
  {
    id: 24, // Presentation 6
    fullName: "Nuzli Hernawan",
    jobTitle: "Business Director of Infrastructure, Cloud & Cybersecurity",
    company: "Telkomsigma",
    image: "/images/speakers/2027/Nuzli Hernawan.png",
  },
  {
    id: 25, // Presentation 7
    fullName: "Dani Aquarius Febrianda",
    jobTitle: "AVP - Head of Information Security (BISO)",
    company: "Prudential Syariah",
    image: "/images/speakers/2027/Dani Aquarius Febrianda.png",
  },
  {
    id: 26, // Presentation 8
    fullName: "Nico Restu Pratama",
    jobTitle: "Head of Cybersecurity",
    company: "Kideco Agung Jaya",
    image: "/images/speakers/2027/Nico Restu Pratama.png",
  },
  {
    id: 27, // Presentation 9 - title/email row was cut off in the original speaker sheet
    fullName: "Eryk Budi Pratama",
    jobTitle: undefined,
    company: "KADIN",
    image: "/images/speakers/2027/Eryk Budi Pratama.png",
  },
];

const SPEAKERS_BY_ID = Object.fromEntries(
  SPEAKERS.map((speaker) => [speaker.id, speaker]),
);

const agendaSpeaker = (id, roleOverride) => {
  const speaker = SPEAKERS_BY_ID[id];
  if (!speaker) {
    throw new Error(`Unknown speaker id in agenda: ${id}`);
  }

  const defaultRole = [speaker.jobTitle, speaker.company]
    .filter(Boolean)
    .join(" - ");

  return {
    name: speaker.fullName,
    image: speaker.image,
    role: roleOverride ?? defaultRole,
  };
};

export const AGENDA_DAY_1 = [
  {
    id: 1,
    time: "08:00 AM - 09:00 AM",
    duration: "60 minutes",
    title: "Registration & Coffee",
    type: "registration",
  },
  {
    id: 2,
    time: "09:00 AM - 09:10 AM",
    duration: "10 minutes",
    location: "Room 1",
    category: "Orientation",
    title: "Welcoming Speech",
    type: "session",
    speaker: {
      name: "Jeffrey Teh",
      image: "/images/contacts/jeffreyteh.png",
      role: "CEO, The TEH Group",
    },
  },
  {
    id: 3,
    time: "09:10 AM - 09:20 AM",
    duration: "10 minutes",
    category: "Opening",
    title: "Opening Speech",
    type: "session",
    speaker: agendaSpeaker(1),
  },
  {
    id: 4,
    time: "09:20 AM - 09:45 AM",
    duration: "25 minutes",
    category: "Keynote Presentation",
    title: "Strategic Transition: From Innovation Leadership to Operational Scale",
    type: "session",
    speaker: agendaSpeaker(2),
  },
  {
    id: 5,
    time: "09:30 AM - Onward",
    location: "Room 3",
    title: "One-to-One Meeting",
    type: "meeting",
  },
  {
    id: 6,
    time: "09:45 AM - 10:30 AM",
    duration: "45 minutes",
    category: "Panel Session (Data)",
    title: "Operationalizing AI at Scale: Bridging Data Governance, Analytics, and MLOps",
    type: "session",
    moderator: agendaSpeaker(3),
    speakers: [agendaSpeaker(4), agendaSpeaker(5), agendaSpeaker(6)],
  },
  {
    id: 7,
    time: "10:30 AM - 11:00 AM",
    duration: "30 minutes",
    category: "Fireside Chat (AI)",
    title: "Innovation Beyond the AI Hype: How Industries Built New Operations Inside Old Institutions",
    type: "session",
    moderator: agendaSpeaker(7),
    speakers: [agendaSpeaker(8)],
  },
  {
    id: 8,
    time: "11:00 AM - 11:30 AM",
    duration: "30 minutes",
    title: "Break + Demo",
    type: "break&demo-session",
  },
  {
    id: 9,
    time: "11:30 AM - 12:15 PM",
    duration: "45 minutes",
    category: "Panel Session (AI)",
    title: "Beyond AI: The Full Tech Stack Behind Innovative Digital Experiences",
    type: "session",
    moderator: agendaSpeaker(9),
    speakers: [agendaSpeaker(10), agendaSpeaker(11)],
  },
  {
    id: 10,
    time: "12:15 PM - 01:00 PM",
    duration: "45 minutes",
    category: "Panel Session (Digital Transformation)",
    title: "Innovating Across a Portfolio: Digital Transformation in Multi-Business Holdings",
    type: "session",
    moderator: agendaSpeaker(12),
    speakers: [agendaSpeaker(13), agendaSpeaker(14)],
  },
  {
    id: 11,
    time: "01:00 PM - 02:00 PM",
    duration: "60 minutes",
    title: "Private Lunch, DEMO and Lunch",
    type: "break&demo-session",
  },
  {
    id: 12,
    time: "02:00 PM - 02:45 PM",
    duration: "45 minutes",
    category: "Panel Session (Transformation)",
    title: "Innovation Inside the Box: Delivering Transformation Under Regulatory Scrutiny and Board-Level Expectations",
    type: "session",
    moderator: agendaSpeaker(15),
    speakers: [
      agendaSpeaker(16),
      agendaSpeaker(17),
      agendaSpeaker(
        18,
        "Senior Vice President - Head of Strategic Transformation - Adira Finance",
      ),
    ],
  },
  {
    id: 13,
    time: "02:45 PM - 03:15 PM",
    duration: "30 minutes",
    title: "Closing Remarks & Certificates",
    type: "session",
    description: "Recap of arc; Cross-cutting themes; Certificates & thank-yous",
  },
];
