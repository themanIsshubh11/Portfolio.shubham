/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import {motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import {
  Menu, X, Server, Brain, Sprout, Users,
  Code, Monitor, Database, Wrench, Folder,
  Mail, Phone, Award, ExternalLink, ChevronRight
} from 'lucide-react';

// Custom SVG components to replace the removed Lucide brand icons
const Github = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/* =========================================
   HOOKS & UTILITIES
   ========================================= */

// 1. Custom Cursor Hook
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const updateMousePosition = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);
  return mousePosition;
};

// 2. Framer Motion Magnetic Component
const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    x.set(middleX * 0.35);
    y.set(middleY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

// 3. Animation Variants
const sectionVariants = {
  hidden: { opacity: 0, y: 50, filter: 'blur(10px)', scale: 0.95 },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

/* =========================================
   DATA
   ========================================= */

const projectsData = [
  {
    id: 1,
    title: "SamStrack",
    description: "A comprehensive full-stack management system designed to track operations efficiently. Implemented core CRUD functionalities, robust REST APIs, and a responsive UI tailored for real-world usage.",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    link: "https://github.com/themanIsshubh11",
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: 2,
    title: "Price Comparison Web",
    description: "A dynamic web application that aggregates product prices from different sources. Uses backend scraping logic coupled with a clean frontend to help users find the best deals instantly.",
    tech: ["HTML/CSS", "JS", "DOM Parsing"],
    link: "https://github.com/themanIsshubh11",
    color: "from-violet-500 to-purple-500"
  },
  {
    id: 3,
    title: "Predictive Maintenance",
    description: "An ML-based analytical system built to predict equipment failures before they happen using historical data. Focuses on minimizing downtime and optimizing maintenance schedules.",
    tech: ["Python", "Machine Learning", "Data Analysis"],
    link: "https://github.com/themanIsshubh11",
    color: "from-emerald-400 to-teal-500"
  },
  {
  title: "PortfolioGen AI",
  description: "An AI-powered portfolio generator designed to create modern developer portfolios using prompt-based customization. Built interactive UI sections, responsive layouts, and dynamic content generation features to simplify personal portfolio creation.",
  tech: ["React.js", "Tailwind CSS", "Prompt Engineering", "JavaScript"],
  link: "https://github.com/themanIsshubh11",
  color: "from-violet-400 to-purple-500"
},
{
  title: "Banking Management System",
  description: "A Java-based banking application developed to manage core banking operations such as account creation, balance management, transactions, and customer records with secure and structured functionality.",
  tech: ["Java", "OOPs", "MySQL"],
  link: "https://github.com/themanIsshubh11",
  color: "from-blue-400 to-cyan-500"
},
{
  title: "Car Rental Project",
  description: "A vehicle rental management system designed to handle car bookings, customer details, availability tracking, and rental operations through a simple and user-friendly interface.",
  tech: ["Java", "HTML", "CSS", "MySQL"],
  link: "https://github.com/themanIsshubh11",
  color: "from-orange-400 to-red-500"
},
{
  title: "OTP Verification Project",
  description: "A secure OTP verification system developed to authenticate users through one-time password validation, improving login security and user verification processes.",
  tech: ["Java", "Spring Boot", "REST API"],
  link: "https://github.com/themanIsshubh11",
  color: "from-emerald-400 to-green-500"
}
];

/* =========================================
   COMPONENTS
   ========================================= */

// 3D Tilt Project Card
const ProjectCard = ({ project, onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.target.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      variants={staggerItem}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      className="relative w-full h-80 rounded-2xl cursor-pointer group perspective-1000"
    >
      <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 group-hover:border-white/20">
        {/* Animated Gradient Background */}
        <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${project.color}`}></div>

        <div className="p-8 h-full flex flex-col justify-between relative z-10 pointer-events-none" style={{ transform: "translateZ(30px)" }}>
          <div>
            <div className="flex justify-between items-center mb-6">
              <Folder className="w-12 h-12 text-blue-400" />
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                <ChevronRight className="w-5 h-5 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">{project.title}</h3>
            <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 mt-4" style={{ transform: "translateZ(20px)" }}>
            {project.tech.slice(0, 3).map((t, i) => (
              <span key={i} className="px-3 py-1 text-xs font-mono text-blue-300 bg-blue-500/10 rounded-full border border-blue-500/20">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Skill Progress Bar
const SkillBar = ({ name, percent, delay }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-end mb-2">
        <span className="text-sm font-medium text-gray-200">{name}</span>
        <span className="text-xs text-gray-500 font-mono">{percent}%</span>
      </div>
      <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.5, delay, ease: [0.25, 1, 0.5, 1] }}
          className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full relative"
        >
          <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[2px] -skew-x-12 animate-[shimmer_2s_infinite]"></div>
        </motion.div>
      </div>
    </div>
  );
};

/* =========================================
   MAIN APP
   ========================================= */

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const { x, y } = useMousePosition();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Enable native smooth scrolling to replace Lenis
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 overflow-hidden relative">

      {/* 1. Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 transform-origin-0 z-50"
        style={{ scaleX }}
      />

      {/* 2. Custom Spotlight Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-0 hidden md:block"
        animate={{ x: x - 250, y: y - 250 }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(0,0,0,0) 70%)',
          mixBlendMode: 'screen',
        }}
      />

      {/* 3. Navbar */}
      <nav className="fixed w-full z-40 top-0 backdrop-blur-xl bg-[#050505]/60 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex justify-between items-center">
          <Magnetic>
            <a href="#" className="text-2xl font-bold tracking-tighter text-white inline-block">
              <span className="text-blue-500">&lt;</span>SD<span className="text-blue-500">/&gt;</span>
            </a>
          </Magnetic>

          <div className="hidden md:flex space-x-10 items-center">
            {['About', 'Skills', 'Projects', 'Timeline', 'Contact'].map((item) => (
              <Magnetic key={item}>
                <a href={`#${item.toLowerCase()}`} className="text-sm font-medium text-gray-400 hover:text-white transition-colors relative group inline-block py-2">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
              </Magnetic>
            ))}
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-300 focus:outline-none z-50">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu AnimatePresence */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: '100vh' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-20 left-0 w-full bg-[#050505]/95 backdrop-blur-2xl border-b border-white/5 md:hidden flex flex-col items-center justify-center space-y-8"
            >
              {['About', 'Skills', 'Projects', 'Timeline', 'Contact'].map((item, i) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-bold text-gray-400 hover:text-white"
                >
                  {item}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto">

        {/* =========================================
            HERO SECTION
            ========================================= */}
        <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              animate={{ y: [0, -20, 0], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]"
            />
            <motion.div
              animate={{ y: [0, 30, 0], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-violet-600/20 rounded-full blur-[100px]"
            />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="text-center relative z-10 w-full"
          >
            <motion.div variants={staggerItem} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-medium text-gray-300">Available for Opportunities</span>
            </motion.div>

            <motion.h1 variants={staggerItem} className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6">
              Shubham <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">Dongre</span>.
            </motion.h1>

            <motion.h2 variants={staggerItem} className="text-2xl md:text-4xl font-semibold text-gray-400 mb-8 max-w-3xl mx-auto">
              Building scalable <span className="text-white">Frontend and Backend</span> with modern,responsive user experience  <span className="text-white">and impactfull Full-Stack Solutions</span>.
            </motion.h2>

            <motion.p variants={staggerItem} className="text-lg text-gray-500 max-w-2xl mx-auto mb-12">
              Java Full Stack Developer passionate about Spring Boot, responsive UI development,
  clean architecture, and solving real-world problems through impactful software solutions.

            </motion.p>

            <motion.div variants={staggerItem} className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Magnetic>
                <a href="#projects" className="px-8 py-4 rounded-full bg-white text-black font-bold tracking-wide hover:scale-105 transition-transform duration-300 flex items-center gap-2">
                  Explore Work <ChevronRight className="w-5 h-5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="px-8 py-4 rounded-full border border-white/20 text-white font-bold tracking-wide hover:bg-white/5 transition-colors duration-300">
                  Contact Me
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </section>

        {/* =========================================
            ABOUT SECTION
            ========================================= */}
        <section id="about" className="py-32 relative">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-white flex items-center gap-4">
              <span className="text-xl font-mono text-blue-500">01.</span> About Me
              <div className="h-[1px] bg-white/10 flex-grow ml-4"></div>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
                <p>
                 <p> Glad to see you here! ✨</p>
                 I’m Shubham Dongre — a Java Full Stack Developer passionate about building scalable web applications and solving real-world problems through technology. I recently completed my B.Tech in Computer Technology from KITS Ramtek (2025).
                </p>
                <p>
                 My core expertise lies in Java, Spring Boot, REST APIs, MySQL, and frontend technologies like HTML, CSS, JavaScript, and React.js. I enjoy developing clean backend systems, creating responsive user interfaces, and continuously improving my problem-solving skills through real projects and hands-on learning.
                </p>
                <p>
                  I have worked on projects like a Student Attendance Management System, Price Comparison Website, and Predictive Maintenance System using Machine Learning. Alongside development, 
                  <p>My Experience as a Front-end Developer at GDG On Campus helped me strengthen my leadership, collaboration, and mentoring abilities by guiding juniors in web development and cloud technologies.</p>

                  I am currently looking for opportunities where I can contribute, learn, and grow as a Software Engineer while building impactful digital solutions.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <Server className="w-6 h-6 text-blue-500" /> <span className="text-gray-200 font-medium">Backend Systems</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Brain className="w-6 h-6 text-violet-500" /> <span className="text-gray-200 font-medium">Logical Problem Solver</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Sprout className="w-6 h-6 text-emerald-500" /> <span className="text-gray-200 font-medium">Continuous Learner</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-orange-500" /> <span className="text-gray-200 font-medium">Team Collaborator</span>
                  </div>
                </div>
              </div>

              <div className="relative group w-full max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-violet-500 rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>

                <div className="relative aspect-[4/5] bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/Shubham.jpg"
                    alt="Shubham Dongre"
                    className="w-full h-full object-cover"
                  />

                  {/* Glass Overlay Grid */}
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* =========================================
            SKILLS SECTION
            ========================================= */}
        <section id="skills" className="py-32">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-white flex items-center gap-4">
              <span className="text-xl font-mono text-blue-500">02.</span> Technical Arsenal
              <div className="h-[1px] bg-white/10 flex-grow ml-4"></div>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
              {/* Column 1 */}
              <div>
                <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                  <Code className="text-blue-500 w-6 h-6" /> Core & Backend
                </h3>
                <SkillBar name="Java" percent={90} delay={0.1} />
                <SkillBar name="Spring Boot" percent={85} delay={0.2} />
                <SkillBar name="Hibernate / JPA" percent={80} delay={0.3} />
                <SkillBar name="REST APIs" percent={90} delay={0.4} />
                <SkillBar name="MySQL / SQL" percent={90} delay={0.5} />
              </div>

              {/* Column 2 */}
              <div>
                <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
                  <Monitor className="text-violet-500 w-6 h-6" /> Frontend & Tools
                </h3>
                <SkillBar name="HTML & CSS" percent={85} delay={0.1} />
                <SkillBar name="JavaScript" percent={80} delay={0.2} />
                <SkillBar name="React / Tailwind" percent={75} delay={0.3} />

                <div className="mt-12">
                  <h4 className="text-sm font-mono text-gray-500 mb-4 uppercase tracking-widest">Development Tools</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Git & GitHub', 'Postman', 'IntelliJ IDEA', 'VS Code', 'Maven', 'Agile'].map((tool, i) => (
                      <motion.span
                        key={tool}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + (i * 0.1) }}
                        viewport={{ once: true }}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 hover:bg-white/10 hover:border-white/20 transition-all cursor-default"
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* =========================================
            PROJECTS SECTION
            ========================================= */}
        <section id="projects" className="py-32">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-white flex items-center gap-4">
              <span className="text-xl font-mono text-blue-500">03.</span> Featured Work
              <div className="h-[1px] bg-white/10 flex-grow ml-4"></div>
            </h2>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} onClick={setSelectedProject} />
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* =========================================
            TIMELINE / EXPERIENCE
            ========================================= */}
        <section id="timeline" className="py-32 relative">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-white flex items-center gap-4">
              <span className="text-xl font-mono text-blue-500">04.</span> Experience & Journey
              <div className="h-[1px] bg-white/10 flex-grow ml-4"></div>
            </h2>

            <div className="max-w-4xl mx-auto relative">
              {/* Vertical Line */}
              <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 md:-translate-x-1/2 rounded-full"></div>

              {[
                {
                  title: "B.Tech Computer Technology",
                  org: "KITS Ramtek",
                  date: "Class of 2025",
                  desc: "Focusing on core computer science subjects, algorithms, and full-stack web development. Active participant in technical symposiums and hackathons.",
                  color: "bg-blue-500", shadow: "shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                },
                {
                  title: "Community Leader / Front-End Dev",
                  org: "GDG On Campus",
                  date: "Past Experience",
                  desc: "Contributed to community projects and events. Managed participant communication, promoted technical learning, and fostered a collaborative tech ecosystem amongst peers.",
                  color: "bg-violet-500", shadow: "shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                },
                {
                  title: "Salesforce Intern",
                  org: "ITNetworkZ Infosystems",
                  date: "Past Experience",
                  desc: "Customized CRM platforms to meet business needs. Developed workflow automations to improve efficiency and gained hands-on experience deploying enterprise cloud solutions.",
                  color: "bg-emerald-500", shadow: "shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                },
                     {
                  title: "Java Full Stack Developer Trainee",
                  org: "Industry Training",
                  date: "Past Experience",
                  desc: "Completed hands-on training in Java Full Stack Development including Java, Spring Boot, SQL, REST APIs, HTML, CSS, JavaScript, and React.js while building real-world web applications and improving problem-solving skills.",
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className={`relative flex flex-col md:flex-row items-center mb-16 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Marker */}
                  <div className={`absolute left-0 md:left-1/2 w-14 h-14 rounded-full bg-[#050505] border border-white/10 flex items-center justify-center transform md:-translate-x-1/2 z-10`}>
                    <div className={`w-4 h-4 rounded-full ${item.color} ${item.shadow}`}></div>
                  </div>

                  {/* Content Box */}
                  <div className={`ml-20 md:ml-0 w-full md:w-[45%] ${i % 2 !== 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
                    <div className="p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-white/20 transition-colors">
                      <span className="text-xs font-mono text-gray-500 mb-2 block tracking-widest uppercase">{item.date}</span>
                      <h3 className="text-2xl font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-blue-400 font-medium mb-4">{item.org}</p>
                      <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* =========================================
            CONTACT SECTION
            ========================================= */}
        <section id="contact" className="py-32 mb-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={sectionVariants}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-10 md:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent opacity-50 pointer-events-none"></div>

              <h2 className="text-5xl md:text-7xl font-black text-white mb-6 relative z-10 tracking-tighter">
                Let's Build <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-500">Together.</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 relative z-10 font-light">
                Whether you have a question, an opportunity, or just want to say hi, my inbox is always open.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
                <Magnetic>
                  <a href="mailto:shubhamdongre60@gmail.com" className="px-10 py-5 rounded-full bg-white text-black font-bold tracking-wide hover:scale-105 transition-transform duration-300 flex items-center gap-3 w-full md:w-auto justify-center">
                    <Mail className="w-5 h-5" /> Say Hello
                  </a>
                </Magnetic>
                <div className="flex gap-4">
                  <Magnetic>
                    <a href="https://github.com/themanIsshubh11" target="_blank" rel="noreferrer" className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300">
                      <Github className="w-6 h-6" />
                    </a>
                  </Magnetic>
                  <Magnetic>
                    <a href="https://www.linkedin.com/in/shubham-dongre-" target="_blank" rel="noreferrer" className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-[#0077b5] hover:border-[#0077b5] transition-all duration-300">
                      <Linkedin className="w-6 h-6" />
                    </a>
                  </Magnetic>
                </div>
              </div>

              <div className="mt-16 flex flex-col md:flex-row justify-center items-center gap-8 text-gray-500 relative z-10 font-mono text-sm">
                <a href="mailto:shubhamdongre60@gmail.com" className="hover:text-white transition-colors">shubhamdongre60@gmail.com</a>
                <span className="hidden md:block w-1 h-1 bg-gray-600 rounded-full"></span>
                <a href="tel:+919309708943" className="hover:text-white transition-colors">+91 9309708943</a>
              </div>
            </div>
          </motion.div>
        </section>

      </main>

      {/* =========================================
          FOOTER
          ========================================= */}
     <footer className="py-8 border-t border-white/5 text-center relative z-10 bg-[#050505]">
  <p className="text-sm text-gray-600 font-mono">
    Designed & Developed with ❤️ by Shubham Dongre 💻 🚀 © {new Date().getFullYear()}
  </p>
</footer>

      {/* =========================================
          PROJECT MODAL (PORTAL / OVERLAY)
          ========================================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              className="absolute inset-0 bg-black/60"
              onClick={() => setSelectedProject(null)}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl bg-[#0a0a0a] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col"
            >
              <div className={`h-32 w-full bg-gradient-to-r ${selectedProject.color} opacity-20`}></div>

              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-8 md:p-12 -mt-16 relative z-10">
                <div className="w-20 h-20 bg-[#050505] border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                  <Folder className="w-10 h-10 text-blue-400" />
                </div>

                <h3 className="text-3xl md:text-5xl font-black text-white mb-6">{selectedProject.title}</h3>

                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tech.map((t, i) => (
                    <span key={i} className="px-4 py-1.5 text-sm font-mono text-gray-300 bg-white/5 border border-white/10 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="w-full h-[1px] bg-white/10 mb-8"></div>

                <p className="text-lg text-gray-400 leading-relaxed mb-10 font-light">
                  {selectedProject.description}
                  <br /><br />
                  *This project highlights my ability to structure robust logic and translate complex requirements into scalable applications using modern web technologies.*
                </p>

                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors"
                >
                  <Github className="w-5 h-5" /> View Source Code <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}