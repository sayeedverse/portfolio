// Single source of truth for personal information.
// Update this file to change the name, links, skills or project.
// Nothing here is invented — only the information Sayeed provided.

export const personal = {
  name: 'Sayeed Anwar',
  shortName: 'Sayeed',
  tagline: 'Exploring Intelligence. Building What\'s Next.',
  title: 'AI & ML Student | Aspiring AI/ML Engineer',
  intro:
    "I'm a passionate AI & ML student exploring the possibilities of Artificial Intelligence, Machine Learning, and Computer Vision. I enjoy building practical solutions, strengthening my technical foundations, and turning innovative ideas into intelligent applications.",
  about:
    'I am a passionate B.Tech CSE (AI & ML) student at Galgotias University, currently building VeriSight AI — a system that detects fake news, manipulated images, and deepfake videos.\n\nI love solving problems with code, learning how AI actually works, and turning ideas into things people can use. Always learning, always building.',
  education: {
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    institution: 'Galgotias University',
    status: 'Currently in 2nd Year',
    session: '2025 — 2029',
  },
  interests: ['Artificial Intelligence', 'Machine Learning', 'Computer Vision'],
  email: 'anwarsayeed519@gmail.com',
  profilePhoto: '/profile.png',
  footerTagline: 'Exploring AI. Building the Future.',
  github: 'https://github.com/sayeedverse',
  githubLabel: 'github.com/sayeedverse',
  linkedin: 'https://www.linkedin.com/in/sayeed-anwar-569188286/',
  linkedinLabel: 'Sayeed Anwar',
  codolio: 'https://codolio.com/profile/Sayeedcodoliyo',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  {
    title: 'Programming',
    skills: ['C++', 'Python'],
  },
  {
    title: 'CS Fundamentals',
    skills: ['Data Structures & Algorithms'],
  },
  {
    title: 'AI & Emerging Technologies',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Computer Vision'],
  },
  {
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Visual Studio Code'],
  },
];

export const project = {
  name: 'VeriSight AI',
  subtitle: 'Multimodal Fake News & Deepfake Detection System',
  description:
    'An AI-powered platform designed to detect fake news, manipulated images, and deepfake videos using Natural Language Processing, Deep Learning, and Computer Vision. It analyzes digital content to identify suspicious patterns and provide insights into media authenticity.',
  techStack: ['Python', 'PyTorch', 'Transformers', 'NLP', 'OpenCV', 'FastAPI', 'React'],
  // Repo does not exist on GitHub yet — link is ready so it opens directly
  // once Sayeed creates a repo named exactly "verisight-ai" under sayeedverse.
  github: 'https://github.com/sayeedverse/verisight-ai',
};

export const contactCards = [
  {
    label: 'Email',
    value: 'anwarsayeed519@gmail.com',
    action: 'Email Me →',
    href: 'mailto:anwarsayeed519@gmail.com',
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/sayeedverse',
    action: 'Follow →',
    href: 'https://github.com/sayeedverse',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Sayeed Anwar',
    action: 'Connect →',
    href: 'https://www.linkedin.com/in/sayeed-anwar-569188286/',
    external: true,
  },
];
