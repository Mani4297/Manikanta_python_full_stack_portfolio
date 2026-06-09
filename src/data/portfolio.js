export const skills = {
  Frontend: [
    { name: "React", level: 80 },
    { name: "JavaScript", level: 75 },
    { name: "HTML5 / CSS3", level: 90 },
    { name: "Tailwind CSS", level: 85 },
  ],
  Backend: [
    { name: "Python", level: 85 },
    { name: "FastAPI", level: 75 },
    { name: "REST APIs", level: 80 },
  ],
  Database: [
    { name: "SQL / MySQL", level: 80 },
    { name: "SQLite", level: 70 },
  ],
  Tools: [
    { name: "Git / GitHub", level: 85 },
    { name: "Jira", level: 75 },
    { name: "Streamlit", level: 80 },
    { name: "Excel / VBA", level: 75 },
  ],
  "AI & ML": [
    { name: "Prompt Engineering", level: 85 },
    { name: "Scikit-learn", level: 70 },
    { name: "Generative AI Tools", level: 80 },
  ],
};

export const projects = [
  {
    title: "Student Placement Prediction System",
    description:
      "ML-powered web app that predicts student placement outcomes using academic and extracurricular data. Built an end-to-end pipeline from data preprocessing to model deployment on Streamlit Cloud.",
    tech: ["Python", "Scikit-learn", "Streamlit", "Pandas", "ML Pipeline"],
    live: "https://student-placement-predictor.streamlit.app",
    github: "https://github.com/Mani4297",
    highlight: true,
    icon: "🎓",
  },
  {
    title: "Excel Sales Analysis Dashboard",
    description:
      "Interactive Excel dashboard for sales data analysis with pivot tables, dynamic charts, and KPI tracking. Enables data-driven business decisions through visual storytelling.",
    tech: ["Excel", "VBA", "Pivot Tables", "Data Visualization"],
    live: null,
    github: "https://github.com/Mani4297",
    highlight: false,
    icon: "📊",
  },
  {
    title: "Enterprise IT Service Desk Simulation",
    description:
      "Simulated real-world ITSM workflows using Jira Service Management — ticket lifecycle, SLA monitoring, escalation handling, and knowledge base creation.",
    tech: ["Jira Service Management", "ITSM", "SLA Management", "Confluence"],
    live: null,
    github: "https://github.com/Mani4297",
    highlight: false,
    icon: "🛠️",
  },
  {
    title: "AI Animated YouTube Channel",
    description:
      "Runs @smiletosoul — an AI-generated animated short video channel, leveraging Gemini and Grok for scriptwriting, visual generation, and automated storytelling pipelines.",
    tech: ["Gemini AI", "Grok", "Prompt Engineering", "Content Creation"],
    live: "https://youtube.com/@smiletosoul",
    github: null,
    highlight: false,
    icon: "🎬",
  },
];

export const certifications = [
  {
    name: "CCNA — Cisco Certified Network Associate",
    org: "Cisco Networking Academy",
    link: "https://drive.google.com/file/d/1Bo0R9Elw4Crs2fGmh2gaAqfhBqwk2z2F/view",
    year: "2024",
  },
  {
    name: "IT Essentials",
    org: "Cisco Networking Academy",
    link: "https://drive.google.com/file/d/1gVp3c9LbSda-Nn9DXhG5GB-inreMcPgD/view",
    year: "2024",
  },
  {
    name: "Cybersecurity Fundamentals",
    org: "NPTEL / IIT",
    link: "https://drive.google.com/file/d/1g5xvJMU4TY8-TISXk5QlhNpRjCfvjvfu/view",
    year: "2024",
  },
  {
    name: "Artificial Intelligence & Machine Learning",
    org: "GeeksforGeeks",
    link: "https://drive.google.com/file/d/1Bv3anaPCfCqo3zhEAjUYbKsmuTb8W2HI/view",
    year: "2024",
  },
  {
    name: "Python Programming",
    org: "HackerRank",
    link: "https://drive.google.com/file/d/1WZmhTx_40ILm52vw6qm8Vk42EYM4vjsj/view",
    year: "2024",
  },
  {
    name: "SQL (Advanced)",
    org: "HackerRank",
    link: "https://drive.google.com/file/d/1UiBpvdYUqJ_MChERSE6U4qV65ZEd4ZlM/view",
    year: "2024",
  },
  {
    name: "Problem Solving",
    org: "HackerRank",
    link: "https://drive.google.com/file/d/198Uta3080Tf5neAlRaYiHwPG8Fb74GCu/view",
    year: "2024",
  },
  {
    name: "Python Full Stack + Generative AI",
    org: "NxtWave CCBP 4.0",
    link: null,
    year: "2025–2026",
  },
];

export const timeline = [
  {
    year: "2020–2022",
    title: "Diploma in Computer Engineering",
    org: "Andhra Polytechnic, Kakinada",
    desc: "Completed Diploma in Computer Engineering with 70.92%. Built a strong foundation in computer fundamentals, networking, and programming.",
    type: "education",
  },
  {
    year: "2023",
    title: "B.Tech IT — Lateral Entry",
    org: "ANITS, Visakhapatnam (Andhra University)",
    desc: "Joined B.Tech Information Technology via lateral entry based on Diploma. Currently maintaining CGPA: 7.31/10.",
    type: "education",
  },
  {
    year: "2023",
    title: "CCNA & IT Essentials Certifications",
    org: "Cisco Networking Academy",
    desc: "Earned industry-recognised networking certifications. Developed strong TCP/IP, routing, and switching skills.",
    type: "cert",
  },
  {
    year: "2024",
    title: "Web Development Internship",
    org: "Bharat Intern (Remote)",
    desc: "Completed hands-on internship building web applications. Enhanced frontend and backend skills in a real-world environment.",
    type: "work",
  },
  {
    year: "2024",
    title: "AI/ML & Cybersecurity Certifications",
    org: "GeeksforGeeks · NPTEL · HackerRank",
    desc: "Stacked certifications in AI/ML, cybersecurity, Python, SQL, and problem solving from top platforms.",
    type: "cert",
  },
  {
    year: "2025–2026",
    title: "Python Full Stack + Generative AI Program",
    org: "NxtWave CCBP 4.0",
    desc: "Enrolled in intensive full-stack program with GenAI specialisation. Building production-grade projects with React, FastAPI, and LLM tools.",
    type: "work",
  },
  {
    year: "2026",
    title: "B.Tech Graduation & Active Job Search",
    org: "ANITS, Visakhapatnam",
    desc: "Graduating with B.Tech IT. Actively targeting Python Full Stack Developer, Data Analyst, and AI/ML roles at top companies.",
    type: "education",
  },
];
