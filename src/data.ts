import { Project, Skill, Testimonial } from './types';
import letsGoImg from './assets/images/lets go.jpg';
import newMcmlImg from './assets/images/new mcml screenshot.png';

export const PERSONAL_INFO = {
  fullName: "ADEGBOLA BENJAMIN TITOBILOLUWA",
  title: "Front-End Developer",
  shortAbout: "My name is ADEGBOLA BENJAMIN TITOBILOLUWA. I build responsive and interactive websites with modern technologies.",
  fullBio: "I am a dedicated and creative Web Developer with a strong passion for designing and engineering high-fidelity digital experiences. I specialize in translating complex visual designs into clean, responsive, and performance-optimized code. By utilizing modern architectures like Html, Css,Boostrap, Javascript,React , Github, Hosting /Development.",
  email: "titobiadegbola45@gmail.com",
  github: "https://github.com/TitobiAdegbola", // Standard professional Github URL format
  linkedin: "https://linkedin.com/in/titobi-adegbola", // Standard professional LinkedIn format
  location: "Ibadan, Nigeria",
  availability: "Available for professional website designing"
};

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Moment Travel Agency",
    description: "A premium, fully responsive interactive travel agency and booking platform featuring dynamic destination filtering, seamless travel package inquiry, and high-performance layout rendering.",
    tags: ["React", "Vite", "Tailwind CSS", "Netlify", "State Management"],
    url: "https://momentcontinentalagency.netlify.app/",
    githubUrl: "https://github.com/TitobiAdegbola",
    image: letsGoImg,
    featured: true,
    category: "frontend"
  },
  {
    id: "project-2",
    title: "Asa - AI Student Assistant",
    description: "An AI student assistant that helps students in terms of any problem they have in their subjects both primary, secondary and university levels.",
    tags: ["React", "Vite", "Gemini AI", "Tailwind CSS", "Educational Tech"],
    url: "https://aistudentassistant.netlify.app/",
    githubUrl: "https://github.com/titobiadegbola45-cmyk/Asa",
    image: "https://picsum.photos/seed/asastudent/800/600",
    featured: true,
    category: "frontend"
  },
  {
    id: "project-3",
    title: "Moment Tours",
    description: "A beautifully crafted tour platform highlighting travel destinations and custom vacation itineraries, focused on immersive travel exploration.",
    tags: ["React", "Vite", "Tailwind CSS", "Netlify", "Travel"],
    url: "https://momentcontinentaltours.netlify.app/",
    githubUrl: "https://github.com/TitobiAdegbola",
    image: newMcmlImg,
    featured: true,
    category: "frontend"
  }
];

export const SKILLS: Skill[] = [
  // Languages
  { name: "JavaScript (ES6+)", category: "languages", level: 92 },
  { name: "TypeScript", category: "languages", level: 88 },
  { name: "HTML5 & CSS3", category: "languages", level: 95 },
  // Frontend
  { name: "React.js", category: "frontend", level: 90 },
  { name: "Tailwind CSS", category: "frontend", level: 96 },
  { name: "Vite", category: "frontend", level: 92 },
  { name: "Next.js", category: "frontend", level: 82 },
  { name: "Motion (Framer)", category: "frontend", level: 85 },
  // Backend
  { name: "Node.js", category: "backend", level: 80 },
  { name: "Express.js", category: "backend", level: 83 },
  { name: "RESTful APIs", category: "backend", level: 86 },
  { name: "Firebase / Firestore", category: "backend", level: 84 },
  // Tools
  { name: "Git & GitHub", category: "tools", level: 90 },
  { name: "Package Managers (npm/yarn)", category: "tools", level: 92 },
  { name: "Responsive Design", category: "tools", level: 98 },
  { name: "Netlify / Vercel Deployment", category: "tools", level: 94 }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "Benjamin is an exceptional developer. He took our designs and brought them to life with incredible detail and stunning performance. Highly recommended!",
    author: "Sarah Jenkins",
    role: "Product Owner",
    company: "DevSprint Technologies",
    avatar: "https://picsum.photos/seed/sarah/150/150"
  },
  {
    id: "test-2",
    quote: "Adegbola's ability to create highly interactive, fluid frontend animations and flawless mobile responsive designs saved us weeks of development effort.",
    author: "Michael Chang",
    role: "Lead UI Designer",
    company: "PixelPerfect Studio",
    avatar: "https://picsum.photos/seed/michael/150/150"
  }
];
