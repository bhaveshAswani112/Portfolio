import type { PersonalInfo, Skill, Experience, Education, Project, ContactInfo } from '../types/portfolio.js'; 
 
export const personalInfo: PersonalInfo = { 
  name: "Bhavesh Aswani", 
  title: "Full Stack Developer & AI Engineer", 
  about: "Passionate software developer specializing in full-stack development, AI integration, and scalable cloud solutions. Building innovative products that serve thousands of users with expertise in modern web technologies and real-time systems.", 
  email: "aswanib133@gmail.com", 
  location: "Jodhpur, India", 
  linkedin: "https://linkedin.com/in/bhavesh-aswani", 
  github: "https://github.com/bhavesh-aswani" 
}; 
 
export const skills: Skill[] = [ 
  { 
    category: "Programming Languages", 
    items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"] 
  }, 
  { 
    category: "Frontend", 
    items: ["React.js", "Next.js", "Tailwind CSS"] 
  }, 
  { 
    category: "Backend", 
    items: ["Node.js", "FastAPI", "Django REST", "WebSocket", "Redis"] 
  }, 
  { 
    category: "Database", 
    items: ["MongoDB", "PostgreSQL"] 
  },
  { 
    category: "DevOps & Cloud", 
    items: ["AWS", "Docker", "Nginx", "Vercel", "AWS S3"] 
  },
  { 
    category: "Tools & Technologies", 
    items: ["Git", "PyTorch", "JWT Authentication", "GitHub OAuth"] 
  }
]; 
 
export const experience: Experience[] = [ 
  { 
    company: "Tata Consultancy Services", 
    title: "Research and Development Intern", 
    location: "Thane, Maharashtra", 
    startDate: "2025-05", 
    endDate: "2025-07", 
    highlights: [ 
      "Developed a full-stack web application using FastAPI and React to modernize a legacy desktop tool, achieving 100% feature parity while integrating original ML models", 
      "Implemented JWT authentication to secure user data and application endpoints, enhancing overall system security", 
      "Analyzed LLM inference query performance by modeling and simulating in CloudSim, identifying key system bottlenecks without requiring physical hardware deployment" 
    ] 
  } 
]; 
 
export const education: Education[] = [ 
  { 
    institution: "Indian Institute of Technology, Jodhpur", 
    degree: "Bachelor of Technology", 
    field: "Electrical Engineering", 
    startDate: "2022", 
    endDate: "2026", 
    location: "Jodhpur, India", 
    gpa: "8.38" 
  },
  { 
    institution: "Mahesh Public School", 
    degree: "Senior Secondary", 
    field: "CBSE Board", 
    startDate: "2019", 
    endDate: "2021", 
    location: "Jodhpur, India", 
    gpa: "87.6%" 
  }
]; 
 
export const projects: Project[] = [ 
  { 
    name: "Vaani | Real-Time Speech-to-Speech AI English Tutor", 
    description: "Built and scaled a real-time, AI-powered English tutoring platform serving over 2,100 users with 1,200+ active users through robust backend architecture", 
    technologies: ["Next.js", "MongoDB", "Deepgram", "Groq", "Azure TTS", "WebSocket"], 
    github: "",
    liveUrl: "https://vanii.ai", 
    highlights: [ 
      "Architected a low-latency speech pipeline integrating Deepgram (STT), Groq (LLM), and Azure (TTS) for seamless real-time voice interactions", 
      "Designed and implemented MongoDB schema to efficiently manage user data and conversation histories for production workloads", 
      "Scaled the platform to support 2,100+ users with 1,200+ active users through optimized infrastructure" 
    ] 
  },
  { 
    name: "Anonymous Messaging App", 
    description: "Engineered a secure, full-stack anonymous messaging application with dynamic URL generation for personalized, private message sharing", 
    technologies: ["Next.js", "MongoDB", "GROQ API", "JWT"], 
    github: "https://github.com/bhaveshAswani112/AnonymousReview",
    liveUrl: "https://anonify.vanii.ai", 
    highlights: [ 
      "Achieved sub-60ms median response time under 48 requests/second load through infrastructure and database query optimization", 
      "Integrated GROQ API for AI-powered message suggestions to enhance user engagement", 
      "Implemented secure authentication and dynamic URL generation for privacy-focused messaging" 
    ] 
  },
  { 
    name: "Deployer | Microservices-Based Deployment Platform", 
    description: "Developed a microservices platform to automate deployment of Vite React projects, simplifying CI/CD for developers", 
    technologies: ["Next.js", "Node.js", "Redis", "AWS S3", "GitHub OAuth", "Docker"], 
    github: "https://github.com/bhaveshAswani112/DeployerBackend",
    liveUrl: "https://deployer-frontend.vercel.app", 
    highlights: [ 
      "Implemented secure user authentication via GitHub OAuth and utilized Redis for efficient real-time inter-service communication", 
      "Integrated AWS S3 for reliable build artifact storage", 
      "Designed intuitive UI for real-time deployment tracking and management" 
    ] 
  }
]; 
 
export const contact: ContactInfo = { 
  email: "aswanib133@gmail.com", 
  phone: "+91-7790869939", 
  linkedin: "https://linkedin.com/in/bhavesh-aswani", 
  github: "https://github.com/bhavesh-aswani", 
  location: "Jodhpur, India" 
};