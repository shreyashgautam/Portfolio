import { Project, Experience, Certificate, SkillCategory, Education } from "./types";
import shreyash1 from "../assets/Photos/shreyash1.png";
import shreyash2 from "../assets/Photos/shreyash2.png";

export const personalInfo = {
  name: "SHREYASH GAUTAM",
  shortName: "Shreyash G",
  role: "AI / ML ENGINEER & FULL STACK DEVELOPER",
  tagline: "Building intelligent AI & ML systems, scalable full-stack applications, and cloud-powered solutions.",
  bio: "Hi, I'm Shreyash Gautam, a passionate Full Stack Developer and AI/ML Engineer with a strong background in web, mobile app development, and computer vision. I am currently pursuing a Bachelor's degree in Computer Science and Engineering (specializing in AI/ML) at VIT Chennai. Over the years, I've honed my skills in Python, Deep Learning, React.js, and Node.js to engineer dynamic, high-performance systems. I aim to solve complex industrial problems with creative, secure, and highly polished digital solutions.",
  email: "shreyashgautam2007@gmail.com",
  web3formsKey: "", // Paste your Web3Forms access key here to receive emails directly (https://web3forms.com)
  googleSheetUrl: "", // Paste your Google App Script Web App URL here to save to Google Sheets (online Excel)
  phone: "+91 79036 32892",
  location: "Chennai, Tamil Nadu",
  resumeUrl: "https://drive.google.com/file/d/13JJC0lg12URh2JtiMHMq1r1Zlfgq7fpx/view?usp=drive_link", 
  avatarUrl: shreyash1, // Professional portrait (smiling)
  laptopUrl: shreyash2, // Professional at laptop (working)
  socials: {
    github: "https://github.com/shreyashgautam/",
    linkedin: "https://www.linkedin.com/in/shreyash-gautam",
    leetcode: "https://leetcode.com/u/shreyash_gautam_10"
  }
};

export const educationList: Education[] = [
  {
    institution: "Vellore Institute Of Technology",
    degree: "B.Tech Computer Science and Engineering (AIML)",
    dateRange: "2023 - 2027",
    location: "Chennai, Tamil Nadu",
    grade: "CGPA: 9.58",
    details: "Focusing on Deep Learning, Computer Vision, Multi-Agent Systems, and Full Stack Web Architectures."
  },
  {
    institution: "Delhi Public School Patna",
    degree: "Class 12th (Senior Secondary)",
    dateRange: "2021 - 2023",
    location: "Patna, Bihar",
    grade: "Percentage: 96%",
    details: "Core subjects: Physics, Chemistry, Mathematics, Computer Science."
  }
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    title: "Research Intern",
    company: "Samsung PRISM",
    dateRange: "Jul 2025 - Mar 2026",
    location: "Remote, India",
    category: "Research Internship",
    description: "Worked on computer vision and vision-language model research for industrial automation and predictive maintenance.",
    achievements: [
      "Developed and deployed YOLO-based deep learning model achieving 94% detection accuracy and 35 FPS real-time performance.",
      "Applied Vision-Language Models (VLMs) for industrial machine state detection, improving accuracy by 30%."
    ]
  },
  {
    id: "exp-2",
    title: "Summer Intern",
    company: "Tata Power Central Odisha Distribution Limited",
    dateRange: "May 2025 - Jul 2025",
    location: "Bhubaneswar, India",
    category: "Internship",
    description: "Developed cutting-edge Android applications with machine learning integration.",
    achievements: [
      "Built Spot Billing system reducing manual errors by 65%.",
      "Created Threat Detection app using YOLOv8 with 92% accuracy.",
      "Implemented seamless API integration using Kotlin."
    ]
  },
  {
    id: "exp-3",
    title: "Undergraduate Teaching Assistant",
    company: "Vellore Institute Of Technology",
    dateRange: "Jan 2025 - Apr 2025",
    location: "VIT Chennai, India",
    category: "Teaching Assistantship",
    description: "Conducted engaging sessions and hands-on workshops on Full Stack Web Development for undergraduate students.",
    achievements: [
      "Mentored 60+ students on MERN stack concepts including React, Node.js, and MongoDB.",
      "Designed interactive lab exercises and real-world projects to strengthen backend and frontend integration."
    ]
  },
  {
    id: "exp-4",
    title: "Vice Chairperson",
    company: "IEEE Photonics Society",
    dateRange: "Mar 2024 - Mar 2026",
    location: "Chennai, India",
    category: "Leadership",
    description: "Leading technical initiatives in photonics, emerging technologies, and academic workshops.",
    achievements: [
      "Led technical webinars and workshops for 200+ attendees.",
      "Coordinated discussions on AI, IoT, and quantum computing with experts.",
      "Fostered collaborative knowledge exchange with distinguished industry professionals."
    ]
  },
  {
    id: "exp-5",
    title: "Off Stage Coordinator",
    company: "Vibrance 2026",
    dateRange: "Jan 2026 - Mar 2026",
    location: "Chennai, India",
    category: "Event Management",
    description: "Managed off-stage coordination and technical infrastructure execution for the annual flagship festival.",
    achievements: [
      "Coordinated overall backstage and off-stage event operations.",
      "Managed crowd flow, artist movement, and stage transition activities.",
      "Ensured smooth communication between technical, management, and hospitality teams."
    ]
  },
  {
    id: "exp-6",
    title: "Web Developer",
    company: "Robotics Club",
    dateRange: "Jan 2025 - Jan 2026",
    location: "VIT Chennai, India",
    category: "Technical",
    description: "Built responsive websites and registration platforms for robotics community outreach and tech challenges.",
    achievements: [
      "Created highly responsive event website with aesthetic layouts.",
      "Implemented real-time registration forms and leaderboard updates.",
      "Enhanced digital visibility of national-level robotics events."
    ]
  }
];

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "ClinSight AI",
    subtitle: "Agentic Clinical Intelligence Platform",
    date: "Mar 2026",
    description: "An AI-powered healthcare intelligence platform using Retrieval-Augmented Generation (RAG) and multi-agent systems to analyze patient records, detect medical risks, and generate structured clinical briefs for faster and smarter healthcare decisions.",
    techStack: ["Python", "React.js", "FAISS", "OCR", "RAG", "Multi-Agent AI"],
    achievements: [
      { label: "Hackathon Result", value: "Winners" },
      { label: "Clinical Brief", value: "<60s" },
      { label: "AI Agents", value: "7 Agents" }
    ],
    features: [
      "RAG-powered semantic search across patient medical records.",
      "7-agent AI pipeline for triage, OCR, drug interaction, and diagnostics.",
      "OCR ingestion system for scanned PDF case sheets and prescriptions."
    ],
    category: "AI Healthcare Platform"
  },
  {
    id: "proj-2",
    title: "ThreatShield",
    subtitle: "AI-Powered Insider Threat Detection System",
    date: "Jul 2025 - Present",
    description: "An enterprise-grade AI and blockchain-powered insider threat detection system with 98.7% accuracy, real-time monitoring, and immutable audit trails for cybersecurity intelligence.",
    techStack: ["React.js", "Django", "XGBoost", "Blockchain", "LSTM", "Kotlin"],
    achievements: [
      { label: "Model Accuracy", value: "98.7%" },
      { label: "SOC Efficiency", value: "↑ 3x" },
      { label: "Response Time", value: "<120ms" }
    ],
    features: [
      "AI ensemble using XGBoost, LSTM, and Isolation Forest models.",
      "Blockchain-based immutable audit trail for forensic investigation.",
      "Real-time visual dashboard with multi-channel alerts and containment scripts."
    ],
    category: "AI Security System"
  },
  {
    id: "proj-3",
    title: "IntelliLib",
    subtitle: "Smart Library Management System",
    date: "Feb 2025",
    description: "Engineered a cross-platform Library Management System (web and mobile), reducing book addition time by 50% and automating email alerts to improve user access by 30%.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    achievements: [
      { label: "Time Reduction", value: "50%" },
      { label: "Checkout Speed", value: "40%↑" },
      { label: "User Access", value: "30%↑" }
    ],
    features: [
      "Cross-platform responsive web application and companion mobile app.",
      "Fast barcode-based book tracking and search indexer.",
      "Automated email alert system for overdue books and reservation availability."
    ],
    category: "Full Stack"
  },
  {
    id: "proj-4",
    title: "EventOps Platform",
    subtitle: "Complete Event Management Solution",
    date: "Sep 2024",
    description: "Built a comprehensive event management platform with Razorpay integration, reducing transaction failures by 40% and boosting user satisfaction in event registrations.",
    techStack: ["Express.js", "JWT", "MongoDB", "Node.js", "Razorpay"],
    achievements: [
      { label: "Transaction Success", value: "40%↑" },
      { label: "Wait Time", value: "50%↓" },
      { label: "User Satisfaction", value: "↑" }
    ],
    features: [
      "Secure Razorpay payment gateway integration with webhooks.",
      "Real-time admin monitoring dashboard with check-in QR scanner.",
      "Automated ticket validation, PDF receipts, and automated email dispatch."
    ],
    category: "Web Platform"
  },
  {
    id: "proj-5",
    title: "NPTEL Quiz Tracker",
    subtitle: "NPTEL Quiz Practice Platform",
    date: "Mar 2025",
    description: "Designed for practicing and revising questions from the NPTEL \"Conversation Economics\" course. Supports weekly quiz tracking and user-friendly interaction.",
    techStack: ["React.js", "Tailwind CSS", "Vercel"],
    achievements: [
      { label: "Quiz Tracker", value: "8 Weeks" },
      { label: "Student Usage", value: "100+" },
      { label: "Practice Mode", value: "Enabled" }
    ],
    features: [
      "Weekly practice sheets from the NPTEL Conversation Economics syllabus.",
      "Interactive question-based testing interface with immediate explanations.",
      "Deployed on Vercel with responsive dark-slate interface and scores analytics."
    ],
    category: "Web App"
  },
  {
    id: "proj-6",
    title: "CryptoClash",
    subtitle: "CTF Event for Cybersecurity Enthusiasts",
    date: "Apr 2025",
    description: "CryptoClash is a thrilling CTF event hosted by VIT Chennai combining cryptography, ethical hacking, and logical puzzles to promote cybersecurity awareness.",
    techStack: ["React.js", "Tailwind CSS", "shadcn/ui", "Vercel"],
    achievements: [
      { label: "CTF Tracks", value: "4 Domains" },
      { label: "Participants", value: "200+" },
      { label: "Frontend", value: "Live & Ready" }
    ],
    features: [
      "Interactive Capture The Flag challenge panel.",
      "Tracks covering Cryptography, Reverse Engineering, Forensics, and Web Exploitation.",
      "Fully responsive interface with real-time countdown, rules schedule, and team registrations."
    ],
    category: "CTF / Frontend"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    description: "Engineering systems that think, analyze, and automate complex tasks.",
    items: [
      { name: "Python", mastery: 94, description: "Advanced scripting, models & automation" },
      { name: "YOLO / Deep Learning", mastery: 93, description: "Object detection & real-time computer vision" },
      { name: "Computer Vision", mastery: 91, description: "Image and video state extraction" },
      { name: "RAG & Multi-Agent AI", mastery: 89, description: "Agentic pipelines & Semantic Search" },
      { name: "Vector Databases", mastery: 86, description: "FAISS indexers & embedding matching" }
    ]
  },
  {
    category: "Frontend Magic",
    description: "Crafting beautiful, accessible, and cinematic web interfaces.",
    items: [
      { name: "React.js", mastery: 95, description: "Modern hooks, context & layout optimization" },
      { name: "Next.js", mastery: 90, description: "Server-side rendering & static build generations" },
      { name: "JavaScript / TS", mastery: 94, description: "Clean, robust ES6+ type-safe codebases" },
      { name: "Tailwind CSS", mastery: 95, description: "Fluid utility grids, variables & visual rhythms" },
      { name: "HTML5 & CSS3", mastery: 98, description: "Semantic tags, accessibility & crisp layouts" }
    ]
  },
  {
    category: "Backend & Systems",
    description: "Powering applications with robust, secure, and fast logical layers.",
    items: [
      { name: "Node.js", mastery: 92, description: "Scalable runtime, event loop & server-side tools" },
      { name: "Express.js", mastery: 90, description: "Optimized REST API routing & secure middleware" },
      { name: "Django", mastery: 87, description: "Pythonic batteries-included MVC servers" },
      { name: "MongoDB", mastery: 88, description: "Flexible NoSQL storage, schema aggregation" }
    ]
  },
  {
    category: "Mobile & Core Platforms",
    description: "Targeting native hardware with clean architectures.",
    items: [
      { name: "Kotlin", mastery: 88, description: "Native Android UI & type-safe compilation" },
      { name: "Android Studio", mastery: 86, description: "Gradle building, profiling & emulator tools" }
    ]
  }
];

export const certificates: Certificate[] = [
  {
    id: "cert-1",
    title: "DataQuest 2.0 - 2nd Position",
    issuer: "VIT University",
    year: "2025",
    description: "Secured 2nd place among 100+ competing teams in DataQuest 2.0 for developing the ThreatShield insider threat intelligence system.",
    badgeText: "Runner-Up"
  },
  {
    id: "cert-2",
    title: "TechnoVIT 2024 - Full Stack Hackathon Winner",
    issuer: "VIT University",
    year: "2024",
    description: "Won the prestigious university-wide full-stack hackathon competing among 100+ teams, demonstrating stellar engineering and collaboration.",
    badgeText: "Winner"
  },
  {
    id: "cert-3",
    title: "Best Idea at Web Works'24",
    issuer: "Android Club (VIT)",
    year: "2024",
    description: "Recognized with the 'Most Innovative Idea' award at the national level Web Works'24 Hackathon, proving unique problem-solving capabilities.",
    badgeText: "Best Idea"
  },
  {
    id: "cert-4",
    title: "CRTFHQ First 60 Fellowship",
    issuer: "CRTFHQ",
    year: "2024",
    description: "Selected as one of the exclusive first 60 fellows globally for technology, system design, and product leadership excellence.",
    badgeText: "Fellowship"
  },
  {
    id: "cert-5",
    title: "Summer Internship Experience",
    issuer: "Tata Power Central Odisha Distribution Limited",
    year: "Summer 2024",
    description: "Recognized for completing practical industrial projects on smart grid tracking, power systems automation, and field intelligence.",
    badgeText: "Internship"
  },
  {
    id: "cert-6",
    title: "Top 12 in Branch - AI & ML",
    issuer: "VIT Chennai",
    year: "Academic Year",
    description: "Achieved academic excellence ranking within the top 12 students in the entire Artificial Intelligence & Machine Learning cohort at VIT.",
    badgeText: "Academic"
  },
  {
    id: "cert-7",
    title: "The Complete Web Development Bootcamp",
    issuer: "Angela Yu - Udemy",
    year: "2024",
    description: "Comprehensive 60+ hours development certification covering front-to-back engineering (HTML, CSS, JS, Node, Express, SQL, React).",
    badgeText: "Certification"
  },
  {
    id: "cert-8",
    title: "Food Stall Committee Member",
    issuer: "Vibrance 2025 - VIT Chennai",
    year: "Jan 2025 - Mar 2025",
    description: "Managed logistics, crowd security, and food stall merchant relations for the grand cultural festival serving 3,000+ active attendees.",
    badgeText: "Leadership"
  },
  {
    id: "cert-9",
    title: "Multiple Hackathon Participations",
    issuer: "Various Technical Societies",
    year: "2024",
    description: "Acquired critical competitive experience and teamwork validation across multiple high-tempo coding hackathons.",
    badgeText: "Participation"
  }
];
