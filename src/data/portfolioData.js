export const profile = {
  name: 'Hridoy Manna',
  role: 'B.Tech CSE (IoT) Undergraduate · Embedded Systems & Full-Stack Engineer',
  tagline:
    'Building practical systems across embedded hardware, computer vision pipelines, and scalable backend architecture.',
  location: 'Kolkata, West Bengal, India',
  // Email assembled dynamically at runtime to avoid plain-HTML scraper bots
  emailUser: 'hmanna.official',
  emailDomain: 'gmail.com',
  githubUrl: 'https://github.com/hridoy-2812',
  linkedinUrl: 'https://www.linkedin.com/in/hridoy-manna-28d',
  summary:
    'Analytical, innovation-driven IoT and software engineer with hands-on experience taking ideas from research and circuit simulation through embedded prototyping and full-stack deployment. Winner of IDEATHON10 (Webel–BCC&I) and Department Rank 7 in B.Tech CSE (IoT).',
}

export const education = {
  degree: 'B.Tech in Computer Science & Engineering (IoT)',
  institute: 'Institute of Engineering and Management, Newtown',
  university: 'University of Engineering and Management, Kolkata',
  cgpa: '8.6 / 10',
  graduationYear: '2028',
}

export const metrics = [
  { label: 'Department Rank', value: '#7', sub: 'Academic Year 2025–2026' },
  { label: 'IDEATHON10', value: '1st Place', sub: 'Webel–BCC&I Winner' },
  { label: 'National Hackathons', value: '2× Finalist', sub: 'HackSynthesis & FusioniX' },
  { label: 'Current CGPA', value: '8.6 / 10', sub: 'B.Tech CSE (IoT)' },
]

export const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'C', 'Java', 'JavaScript (Node.js)'],
  },
  {
    title: 'Full-Stack & Backend',
    items: ['Express.js', 'MongoDB', 'Mongoose ODM', 'REST APIs', 'JWT', 'RBAC', 'SheetJS', 'Multer'],
  },
  {
    title: 'IoT & Embedded Hardware',
    items: ['ESP32', 'Arduino UNO', 'NodeMCU', 'Raspberry Pi', 'Sensor Integration', 'Embedded C'],
  },
  {
    title: 'Computer Vision & AI',
    items: ['YOLO (Object Detection)', 'ArcFace Embeddings', 'OpenCV', 'Deep Learning Pipelines'],
  },
  {
    title: 'Simulation & Tools',
    items: ['Proteus 8', 'LTSpice', 'AutoCAD', 'MATLAB', 'Power BI', 'Git', 'VS Code'],
  },
]

export const experience = [
  {
    role: 'IoT Research Intern',
    organization: 'Innovation & Entrepreneurship Development Centre (IEDC – ECE), UEM Kolkata',
    period: 'Dec 2025 – Present',
    points: [
      'Conducted applied research on embedded IoT frameworks, circuit prototyping, and hardware-to-cloud interfaces using ESP32 and Arduino boards.',
      'Simulated, tested, and validated circuit architectures in Proteus 8 and LTSpice to improve stability, reduce noise, and optimize signal integrity.',
      'Built automated modules interfacing embedded sensor arrays with software triggers and communication controllers.',
    ],
  },
]

export const projects = [
  {
    title: 'CivicKolkata',
    subtitle: 'Smart-City Grievance & SLA Governance Engine',
    category: 'AI & Full-Stack',
    status: 'Ongoing · HackSynthesis 3.0 Finalist',
    description:
      'Autonomous municipal grievance platform using cross-lingual semantic clustering (Bengali, Hindi, English) and spatial deduplication to merge citizen reports into unified Master Issues with automated SLA prioritization.',
    tech: ['Python', 'FastAPI', 'SQLite', 'BAAI/bge-m3', 'DistilBART', 'Tailwind CSS'],
  },
  {
    title: 'EduMAR',
    subtitle: 'AI-Powered Academic Activity Record Verification System',
    category: 'AI & Full-Stack',
    status: 'Ongoing · Private Repo',
    description:
      'Centralized verification backend automating student MAR point calculations, bulk spreadsheet imports, and role-based administrative workflows with JWT authentication and bcrypt encryption.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'SheetJS'],
  },
  {
    title: 'SentriCAM',
    subtitle: 'Automated Vision-Based Security & Attendance Infrastructure',
    category: 'Computer Vision',
    status: '2025–26 · IDEATHON10 Winner',
    description:
      'Non-intrusive security and automated attendance ecosystem leveraging existing institutional camera feeds with real-time person tracking and high-accuracy facial embedding verification.',
    tech: ['Python', 'YOLO', 'ArcFace', 'OpenCV'],
  },
  {
    title: 'ResQon',
    subtitle: 'Smart Emergency Healthcare & Ambulance Dispatch Platform',
    category: 'AI & Full-Stack',
    status: '2025–26 · Private Repo',
    description:
      'Responsive emergency dispatch platform connecting patients directly with nearby ambulance providers to reduce response latency through geolocation-based matching and live coordination.',
    tech: ['Mobile App', 'Geolocation APIs', 'REST APIs', 'Node.js'],
  },
  {
    title: 'Bluetooth-Controlled Robotic Vehicle',
    subtitle: 'Embedded Wireless Robotics Testbed',
    category: 'IoT & Hardware',
    status: '2024 · Hardware Build',
    description:
      'Wireless robotic platform controlled over serial Bluetooth communication for precision motor actuation and navigation.',
    tech: ['Arduino UNO', 'HC-05 Bluetooth', 'L298N Motor Driver', 'Embedded C'],
  },
]

export const achievements = [
  {
    title: 'Department Rank 7',
    date: 'Sep 2026',
    detail:
      'Awarded for academic excellence in 2nd-year university examinations (Academic Year 2025–2026) among the B.Tech CSE (IoT) cohort at UEM Kolkata.',
  },
  {
    title: '1st Place Winner — IDEATHON10',
    date: 'Jan 2026',
    detail: 'Webel–BCC&I Tech Incubation Centre, for designing SentriCAM.',
  },
  {
    title: 'Finalist — HackSynthesis 3.0',
    date: 'Sep 2026',
    detail: '30-hour national hackathon organized by DriveBlaze, UEM Kolkata, for CivicKolkata.',
  },
  {
    title: "Finalist — FusioniX '26",
    date: 'Sep 2026',
    detail: '24-hour national hackathon at UEM Kolkata, for AgriChain.',
  },
]

export const certifications = [
  { title: 'AI Infrastructure and Operations Fundamentals', issuer: 'NVIDIA' },
  { title: 'The Joy of Computing using Python', issuer: 'NPTEL' },
  { title: 'Understanding Incubation & Entrepreneurship', issuer: 'NPTEL' },
  { title: 'Foundations of User Experience (UX) Design', issuer: 'Google (Coursera)' },
  { title: 'Introduction to Social Media Marketing', issuer: 'Meta (Coursera)' },
  { title: 'Cybersecurity Fundamentals', issuer: 'Coursera' },
  { title: 'Introduction to Programming with MATLAB', issuer: 'Coursera' },
  { title: 'Information Theory', issuer: 'Coursera' },
]