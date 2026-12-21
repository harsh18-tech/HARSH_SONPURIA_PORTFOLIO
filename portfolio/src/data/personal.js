// Single source of truth for personal details. Everything here comes from the
// resume / existing portfolio. Anything unverified is marked with PLACEHOLDER.
export const personal = {
  name: "Harsh Sonpuria",
  role: "Full Stack Java Developer",
  tagline: "A little code. A lot of curiosity.",
  intro:
    "I study Computer Science and work across the stack with Java, Spring Boot, MySQL and JavaScript. I like taking a real problem and building something people can use.",
  location: "Bhopal, Madhya Pradesh, India",
  email: "sonpuriaharsh@gmail.com",
  github: "https://github.com/harsh18-tech",
  githubUser: "harsh18-tech",
  linkedin: "https://www.linkedin.com/in/harsh-sonpuria-072a3032b",
  resume: `${import.meta.env.BASE_URL}Harsh_Sonpuria_RESUME_2026.pdf`,
  // Drop a photo at public/images/profile.jpg and set this to `${import.meta.env.BASE_URL}images/profile.jpg`.
  profileImage: null,
};

export const education = {
  college: "Jai Narain College of Technology (JNCT)",
  city: "Bhopal",
  degree: "B.Tech",
  branch: "Computer Science & Engineering",
  status: "Third year",
  cgpa: "7.69 / 10",
  // PLACEHOLDER: add the exact academic period from your resume, e.g. "2023 to 2027".
  period: "[Add academic period]",
};

export const about = [
  "I'm in my third year of Computer Science Engineering at Jai Narain College of Technology, Bhopal. Internships and my own projects are where I've done most of my hands-on web work.",
  "What keeps me interested is the moment something starts working for the person using it. I'm still learning, and I enjoy that part too.",
];

export const stats = [
  { value: "03", label: "Featured projects" },
  { value: "04", label: "Internship / ambassador roles" },
  { value: "7.69", label: "CGPA out of 10" },
];

export const experience = [
  {
    date: "Jun 2026 to Aug 2026",
    title: "Java Full Stack Developer Intern",
    org: "EduSkills",
    text: "Developed and maintained full-stack web applications using Java, Spring Boot, MySQL, HTML, CSS and JavaScript, focusing on backend development, REST APIs and database integration.",
    tags: ["Java", "Spring Boot", "MySQL", "REST APIs"],
  },
  {
    date: "Jul 2025 to Dec 2025",
    title: "Campus Ambassador Intern",
    org: "Techfest, IIT Bombay",
    text: "Promoted Techfest events through digital outreach, increased student engagement and encouraged participation through campus networking and communication.",
    tags: ["Outreach", "Communication"],
  },
  {
    date: "Aug 2025 to Sep 2025",
    title: "Web Development Intern",
    org: "VaultofCodes",
    text: "Gained hands-on experience in web development and front-end technologies, applying technical skills to website development and problem-solving.",
    tags: ["Front end", "Web development"],
  },
  {
    date: "Jul 2025 to Aug 2025",
    title: "Web Development Intern",
    org: "ApexPlanet Software Pvt Ltd",
    text: "Developed foundational front-end skills using HTML, CSS and JavaScript and applied web development concepts to strengthen technical and problem-solving skills.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

// PLACEHOLDER: no certifications or formal achievements were in the source
// material. Fill these arrays and the section renders them automatically.
export const certifications = [];
export const achievements = [];
