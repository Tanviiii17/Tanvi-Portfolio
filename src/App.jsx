import React, { useState, useEffect, useRef } from 'react';
import { 
  User, Layers, Briefcase, Mail, Github, Linkedin, AtSign, 
  Send, Menu, X, Code2, Database,
  GraduationCap, Sparkles, Sun, Moon, Award, Zap, Globe, 
  Cpu, Smartphone, Server, Lock, Unlock, Download, 
  Flower2, Sprout, Terminal, BrainCircuit, Shield, Network,
  BookOpen, ChevronRight, FileText, Upload, LayoutDashboard,
  Check, CheckCheck, Copy, Search, Settings, Cloud, Box, GitBranch, Bot
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring, useInView, animate } from 'framer-motion';
import emailjs from '@emailjs/browser';

const theme = {
  bg: 'bg-[#FDF6F0]',
  sidebar: 'bg-[#EADBC8]',
  textPrimary: 'text-[#3C2A21]',
  textSecondary: 'text-[#7A6A5E]',
  border: 'border-[#D7C3B5]',
  accent: '#A855F7',
  accentSecondary: '#3C2A21'
};

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className="w-full max-w-6xl mx-auto px-6 py-12 lg:py-20"
  >
    {children}
  </motion.div>
);

const Counter = ({ from, to, suffix = "", decimals = 0, duration = 2 }) => {
  const nodeRef = useRef();
  const inView = useInView(nodeRef, { once: true });
  
  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration: duration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate(value) {
          if (nodeRef.current) {
            const formatted = decimals > 0 
              ? value.toFixed(decimals) 
              : Math.round(value).toLocaleString();
            nodeRef.current.textContent = formatted + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [inView, from, to, decimals, suffix, duration]);

  return <span ref={nodeRef}>{from}{suffix}</span>;
};

const SubtleNeuralBackground = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(60, 42, 33, 0.15)';
        ctx.fill();
      }
    }
    const init = () => {
      resize();
      particles = Array.from({ length: 80 }, () => new Particle());
    };
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.08 - dist / 2250})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    window.addEventListener('resize', resize);
    init();
    animate();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none opacity-80" />;
};

const FloatingIcons = () => {
  const [elements, setElements] = useState([]);
  useEffect(() => {
    const icons = [BrainCircuit, Code2, Database, Cpu, Globe, Server, Sparkles, Terminal, Network];
    const newElements = Array.from({ length: 25 }).map(() => {
      const Icon = icons[Math.floor(Math.random() * icons.length)];
      return {
        Icon,
        left: `${Math.random() * 100}vw`,
        top: `${Math.random() * 100}vh`,
        duration: `${Math.random() * 40 + 40}s`,
        delay: `-${Math.random() * 40}s`,
        size: Math.random() * 50 + 30,
        tx: `${(Math.random() - 0.5) * 300}px`,
        ty: `${(Math.random() - 0.5) * 300}px`
      };
    });
    setElements(newElements);
  }, []);
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {elements.map((el, i) => (
        <div
          key={i}
          className="absolute text-[#3C2A21] opacity-[0.05] animate-float-icon"
          style={{
            left: el.left,
            top: el.top,
            width: el.size,
            height: el.size,
            animationDuration: el.duration,
            animationDelay: el.delay,
            '--tx': el.tx,
            '--ty': el.ty
          }}
        >
          <el.Icon size={el.size} />
        </div>
      ))}
    </div>
  );
};

const Typewriter = ({ sequences }) => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);
  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % sequences.length;
      const fullText = sequences[i];
      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
      setTypingSpeed(isDeleting ? 80 : 150);
      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, sequences]);
  return (
    <span className="inline-block min-h-[1.5em]">
      {text}<span className="animate-pulse border-r-2 border-[#A855F7] ml-1"></span>
    </span>
  );
};

const FlipCard = ({ front, back, className = "" }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  return (
    <div
      className={`perspective-1500 w-full group cursor-pointer ${className}`}
      onMouseEnter={() => window.innerWidth > 768 && setIsFlipped(true)}
      onMouseLeave={() => window.innerWidth > 768 && setIsFlipped(false)}
      onClick={() => window.innerWidth <= 768 && setIsFlipped(!isFlipped)}
    >
      <div
        className={`relative h-full w-full transition-transform duration-700 preserve-3d will-change-transform ${isFlipped ? 'rotate-y-180' : ''}`}
        style={{ transformStyle: 'preserve-3d', transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
      >
        <div
          className="absolute inset-0 rounded-[2.5rem] border border-[#D7C3B5] bg-white shadow-lg flex flex-col items-center justify-center p-6 transition-all duration-500 group-hover:shadow-2xl z-[2]"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(0deg) translateZ(2px)' }}
        >
          {front}
        </div>
        <div
          className="absolute inset-0 rounded-[2.5rem] border border-[#3C2A21]/20 bg-[#FDF6F0] shadow-2xl flex flex-col p-6 rotate-y-180 transition-all duration-500 z-[1]"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg) translateZ(2px)' }}
        >
          <div className="h-full w-full flex flex-col">{back}</div>
        </div>
      </div>
    </div>
  );
};

const Home = () => (
  <PageWrapper>
    <div className="flex flex-col items-center text-center mt-10">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8 }} className="relative mb-12">
        <div className="absolute -inset-4 bg-[#EADBC8] rounded-full rotate-6 opacity-30 animate-pulse" />
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-8 border-white shadow-2xl relative z-10 bg-[#EADBC8]">
          <img 
            src="Tanvi_img.jpeg" 
            alt="Tanvi Singh" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://api.dicebear.com/7.x/avataaars/svg?seed=Tanvi&backgroundColor=EADBC8";
            }}
          />
        </div>
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
        style={{ fontFamily: 'serif' }} className="text-6xl md:text-8xl font-light italic tracking-tighter uppercase mb-4 text-[#3C2A21]"
      >
        Tanvi Singh
      </motion.h1>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-lg md:text-2xl font-bold text-[#A855F7] mb-8 uppercase tracking-widest text-center">
        <Typewriter sequences={["AI Systems Engineer", "Generative AI Developer", "Applied ML Researcher"]} />
      </motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }} className="text-lg max-w-2xl leading-relaxed text-[#3C2A21] opacity-70 mb-12 font-medium">Building high-performance, deployable AI systems — specializing in edge ML optimization and enterprise-grade LLM infrastructure.</motion.p>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }} className="flex flex-wrap gap-4 justify-center">
        <a href="/resume Tanvi.pdf" download="Tanvi_Singh_Resume.pdf" className="bg-[#3C2A21] text-white px-10 py-5 rounded-[2.5rem] font-black text-sm tracking-widest uppercase hover:bg-black transition-all shadow-xl active:scale-95 flex items-center gap-3">Download Resume <Download size={18} /></a>
        <a href="https://linkedin.com/in/tanvi-singh-511963247" target="_blank" rel="noreferrer" className="px-10 py-5 rounded-[2.5rem] border border-[#3C2A21] text-[#3C2A21] font-black text-sm tracking-widest uppercase hover:bg-[#3C2A21]/5 transition-all flex items-center gap-3">LinkedIn <Linkedin size={18} /></a>
        <a href="https://github.com/Tanviiii17" target="_blank" rel="noreferrer" className="px-10 py-5 rounded-[2.5rem] border border-[#3C2A21] text-[#3C2A21] font-black text-sm tracking-widest uppercase hover:bg-[#3C2A21]/5 transition-all flex items-center gap-3">GitHub <Github size={18} /></a>
      </motion.div>
    </div>
  </PageWrapper>
);

const About = () => (
  <PageWrapper>
    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ fontFamily: 'serif' }} className="text-5xl font-light italic mb-12 text-[#3C2A21]">The Story.</motion.h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center text-[#3C2A21]">
      <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="p-10 lg:p-16 rounded-[4rem] border border-[#D7C3B5] bg-white shadow-2xl relative overflow-hidden z-10">
        <p className="text-xl leading-[1.9] opacity-80 font-medium italic">"I am a Computer Science student at SRM Institute of Science and Technology focused on Data Analytics and Machine Learning. Having completed research and engineering internships at Samsung R&D and Nokia, I specialize in bringing AI from laboratory concepts to production-ready systems."</p>
      </motion.div>
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="p-8 rounded-[3rem] bg-[#EADBC8] shadow-lg border border-white">
          <Terminal size={32} className="mb-4 text-[#3C2A21]" />
          <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter">Industrial Impact</h3>
          <p className="text-sm font-bold opacity-60">Optimized LLM token usage by <Counter from={0} to={70} suffix="%" /> at Nokia through modular conversational BI architecture.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="p-8 rounded-[3rem] bg-[#3C2A21] text-white shadow-xl">
          <Smartphone size={32} className="mb-4 text-[#A855F7]" />
          <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter">On-Device Research</h3>
          <p className="text-sm font-bold opacity-60">Engineered a sound localization model under <Counter from={0} to={5} suffix="MB" /> for hardware-constrained edge environments.</p>
        </motion.div>
      </div>
    </div>
  </PageWrapper>
);

const Experience = () => {
  const experiences = [
    { company: 'Nokia Solutions & Networks', role: 'Software Engineering Intern', date: 'Dec 2026 - March 2026', points: ['Built internal Factory GPT for natural language insights.', <>Reduced LLM token usage by <Counter from={0} to={70} suffix="%" /> via optimization.</>, 'Developed OCR-based automated analytics.'] },
    { company: 'Samsung R&D Institute India', role: 'Samsung PRISM Research Intern', date: 'Apr 2025 - Present', points: [<>Sound source localization achieving <Counter from={0} to={80} suffix="%" /> accuracy.</>, <>Processed <Counter from={0} to={34000} suffix="+" /> real-world audio samples.</>, <>Model compression under <Counter from={0} to={5} suffix="MB" /> for edge hardware.</>] }
  ];
  return (
    <PageWrapper>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ fontFamily: 'serif' }} className="text-[clamp(2.5rem,8vw,3rem)] md:text-5xl font-light italic mb-10 md:mb-16 text-[#3C2A21]">Work Journey.</motion.h2>
      <div className="space-y-8 md:space-y-12 w-full">
        {experiences.map((exp, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 40 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 md:p-10 lg:p-16 rounded-[2rem] md:rounded-[4rem] border border-[#D7C3B5] bg-white shadow-xl group text-[#3C2A21] w-full"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0 mb-6 md:mb-8 border-b border-black/5 pb-6 md:pb-8 w-full">
              <div className="w-full md:w-auto">
                <h3 className="text-[clamp(1.5rem,6vw,2.25rem)] md:text-4xl font-black tracking-tighter uppercase group-hover:text-[#A855F7] transition-colors leading-tight">{exp.role}</h3>
                <p className="text-[clamp(1rem,4vw,1.25rem)] md:text-xl font-bold mt-2 opacity-40">{exp.company}</p>
              </div>
              <span className="bg-[#3C2A21] text-white px-4 md:px-6 py-2 rounded-full text-[clamp(0.65rem,2.5vw,0.75rem)] md:text-xs font-black uppercase tracking-widest h-fit whitespace-nowrap self-start md:self-auto">{exp.date}</span>
            </div>
            <ul className="space-y-3 md:space-y-4 w-full">
              {exp.points.map((p, j) => (
                <li key={j} className="flex gap-3 md:gap-4 items-start text-[clamp(0.875rem,3.5vw,1.125rem)] md:text-lg font-bold opacity-60 w-full">
                  <ChevronRight size={20} className="text-[#A855F7] mt-1 shrink-0" /> 
                  <span className="flex-1">{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  );
};

const Projects = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const projects = [
    { 
      title: 'Factory GPT (Nokia)', 
      impact: <><Counter from={0} to={70} suffix="%" /> Token Efficiency</>, 
      tech: 'Python • LLMs • RAG', 
      desc: 'Built internal Factory GPT enabling natural language access to factory insights without direct database exposure. Integrated LLM-based summarization and reduced token usage by 70% through modular architecture optimization.',
      github: 'https://github.com/Tanviiii17/nokia-factory-gpt'
    },
    { 
      title: 'Sound Localization', 
      impact: <><Counter from={0} to={80} suffix="%" /> On-Device Accuracy</>, 
      tech: 'YAMNet • Python • Edge ML', 
      desc: 'Developed an on-device single-microphone sound source localization model for short speech utterances. Engineered a dataset of 34,000+ real-world audio samples. Implemented YAMNet-based pipeline with size under 5 MB.' 
    },
    { 
      title: 'WealthWise AI', 
      impact: <><Counter from={0} to={60} suffix="%" /> Research Reduction</>, 
      tech: 'React • Flask • Gemini API', 
      desc: 'Full-stack AI investment advisory platform providing real-time Indian market insights. Integrated Google Gemini API to automate financial analysis, reducing manual research effort for retail users by 60%.',
      github: 'https://github.com/Tanviiii17/WealthWise'
    },
    { 
      title: 'EV Charging Locator', 
      impact: <><Counter from={0} to={40} suffix="%" /> Faster Search</>, 
      tech: 'Mapping API • Real-time DB', 
      desc: 'Mapped 100+ charging stations with real-time slot availability. Implemented real-time tracking systems and geospatial query optimization that reduced user search time by approximately 40%.',
      github: 'https://github.com/Tanviiii17/EV-Charging-Station-App' 
    },
    { 
      title: 'Adaptability Prediction', 
      impact: <><Counter from={0} to={85} suffix="%" /> Prediction Precision</>, 
      tech: 'ML • Bayes • Scikit-learn', 
      desc: 'Built a Gaussian Naive Bayes model using 13 features to predict student academic adaptability. Improved prediction accuracy from 67% to 85% through rigorous feature engineering and model training.',
      github: 'https://github.com/Tanviiii17/EduPredict-AI'
    },
    {
      title: 'KOLAM AI',
      impact: <><Counter from={0} to={5631} /> IMAGE DATASET</>,
      tech: 'PYTHON • TENSORFLOW • FLASK • EFFICIENTNETB3',
      desc: 'AI-powered Kolam pattern analysis and recreation system using a fine-tuned EfficientNetB3 model trained on 5,631 curated Kolam images across six classes. Supports symmetry analysis, pattern classification, digital recreation, and generation of new Kolam variations.',
      github: 'https://github.com/Tanviiii17/KolamAI'
    },
    {
      title: 'SMARTDESK',
      impact: 'FULL STACK SAAS',
      tech: 'SPRING BOOT • NEXT.JS • POSTGRESQL • TAILWIND',
      desc: 'Full-stack IT Ticketing System built using Spring Boot, Next.js, PostgreSQL, and Tailwind CSS featuring JWT authentication, role-based access control, REST APIs, and a responsive SaaS-style dashboard.',
      github: 'https://github.com/Tanviiii17/SmartDesk---Full-Stack-IT-Ticketing-System'
    }
  ];
  return (
    <PageWrapper>
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ fontFamily: 'serif' }} className="text-5xl font-light italic mb-16 text-right text-[#3C2A21]">Projects.</motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((proj, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            animate={{ 
              scale: hoveredIdx === i ? 1.05 : 1, 
              filter: hoveredIdx !== null && hoveredIdx !== i ? 'blur(10px)' : 'none', 
              opacity: hoveredIdx !== null && hoveredIdx !== i ? 0.3 : 1, 
              zIndex: hoveredIdx === i ? 100 : 1 
            }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className={`p-12 rounded-[3.5rem] bg-white border border-[#D7C3B5] shadow-xl group relative overflow-hidden text-[#3C2A21] h-[500px] flex flex-col justify-between`}
          >
            <div className="flex justify-between items-start">
              <div className={`w-14 h-14 bg-[#EADBC8] rounded-2xl flex items-center justify-center group-hover:bg-[#3C2A21] group-hover:text-white transition-colors`}><Globe size={24} /></div>
              <div className="px-4 py-1 bg-green-500/10 text-green-700 rounded-full text-[10px] font-black uppercase tracking-widest">{proj.impact}</div>
            </div>
            <div>
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">{proj.title}</h3>
              <AnimatePresence>
                {hoveredIdx === i ? (
                  <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-sm font-bold opacity-80 leading-relaxed italic border-l-4 border-[#A855F7] pl-4">{proj.desc}</motion.p>
                ) : (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-black uppercase tracking-widest opacity-30">{proj.tech}</motion.p>
                )}
              </AnimatePresence>
            </div>
            <div className="flex justify-between items-center pt-8 border-t border-black/5">
               <span className="text-[10px] font-black opacity-30">GitHub: Tanviiii17</span>
               {proj.github ? (
                 <a 
                   href={proj.github} 
                   target="_blank" 
                   rel="noreferrer" 
                   className="opacity-30 group-hover:opacity-100 transition-opacity hover:text-[#A855F7] z-20 relative cursor-pointer"
                 >
                   <Github size={20} />
                 </a>
               ) : (
                 <Github size={20} className="opacity-30" />
               )}
            </div>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  );
};

const Publications = () => {
  const publications = [
    {
      title: "Edge-Deployable Student Adaptability Prediction via Optimized Gaussian Naive Bayes",
      authors: "Tanvi Singh, Soumyadip Maiti, A. K. Cherian",
      conference: "IEEE ADSSSC 2026",
      status: "ACCEPTED",
      description: "Research introducing an optimized Gaussian Naive Bayes framework for student adaptability prediction, achieving strong predictive performance while remaining lightweight enough for edge deployment."
    }
  ];
  return (
    <PageWrapper>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        transition={{ duration: 0.6 }} 
        style={{ fontFamily: 'serif' }} 
        className="text-5xl font-light italic mb-16 text-[#3C2A21]"
      >
        Publications.
      </motion.h2>
      <div className="space-y-8">
        {publications.map((pub, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="p-10 lg:p-16 rounded-[4rem] border border-[#D7C3B5] bg-white shadow-xl text-[#3C2A21] relative overflow-hidden"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-[#3C2A21]/10">
              <div>
                <span className="bg-[#A855F7]/10 text-[#A855F7] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mr-3">
                  {pub.status}
                </span>
                <span className="text-sm font-bold opacity-60 uppercase tracking-wider">{pub.conference}</span>
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-4 leading-snug">{pub.title}</h3>
            <p className="text-base font-bold text-[#A855F7] mb-6 uppercase tracking-wider">{pub.authors}</p>
            <p className="text-lg leading-[1.8] opacity-75 font-medium italic pl-4 border-l-4 border-[#3C2A21]">{pub.description}</p>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  );
};

const Achievements = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <PageWrapper>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }} 
        transition={{ duration: 0.6 }} 
        style={{ fontFamily: 'serif' }} 
        className="text-5xl font-light italic mb-16 text-right text-[#3C2A21]"
      >
        Achievements.
      </motion.h2>
      
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="p-10 lg:p-16 rounded-[4rem] border border-[#D7C3B5] bg-white shadow-xl text-[#3C2A21]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-[#3C2A21] text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <Award size={14} /> Samsung PRISM
              </span>
              <span className="bg-green-500/10 text-green-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                TOP PERFORMING PROJECT
              </span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-tight">
              Samsung PRISM Certificate of Excellence
            </h3>
            
            <p className="text-lg leading-[1.8] opacity-75 font-medium">
              Received the Samsung PRISM Certificate of Excellence for outstanding performance in the Samsung PRISM research internship for the project:
            </p>
            
            <div className="p-6 bg-[#FDF6F0] rounded-[2.5rem] border border-[#D7C3B5]/50">
              <p className="text-base font-black uppercase tracking-tight text-[#3C2A21] italic">
                "Sound Event Localization for Short Utterances Using Fixed One Mic Geometry from Smartphone"
              </p>
            </div>
            
            <p className="text-base font-bold opacity-60">
              Recognized among the best-performing projects in the program.
            </p>
          </div>
          
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-zoom-in rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl bg-[#EADBC8] max-w-full aspect-[4/3] relative group"
              onClick={() => setIsOpen(true)}
            >
              <img 
                src="samsung_prism_certificate.png" 
                alt="Samsung PRISM Certificate of Excellence"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white/95 text-[#3C2A21] px-5 py-3 rounded-full text-xs font-black uppercase tracking-widest shadow-lg flex items-center gap-2 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Search size={14} /> View Certificate
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6 cursor-zoom-out"
            onClick={() => setIsOpen(false)}
          >
            <button 
              className="absolute top-8 right-8 p-4 bg-white/10 text-white hover:bg-white/20 rounded-full transition-colors z-[310] cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <X size={24} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-5xl max-h-[90vh] w-full rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src="samsung_prism_certificate.png" 
                alt="Samsung PRISM Certificate of Excellence"
                className="w-full h-auto max-h-[85vh] object-contain mx-auto"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
};

const TechStack = () => {
  const categorizedStack = [
    {
      category: "Programming",
      items: [
        { tech: 'Python', icon: Code2, cat: 'Core', back: 'Core language for ML pipelines, backend systems, and edge ML.' },
        { tech: 'C++', icon: Cpu, cat: 'Systems', back: 'Used for performance-critical logic and low-level hardware interactions.' },
        { tech: 'Java', icon: BookOpen, cat: 'Enterprise', back: 'Object-oriented programming for scalable enterprise software.' },
        { tech: 'JavaScript', icon: FileText, cat: 'Web', back: 'Frontend interactivity and asynchronous API integrations.' },
        { tech: 'SQL', icon: Database, cat: 'Data', back: 'Database management and geospatial query optimization.' }
      ]
    },
    {
      category: "AI & Machine Learning",
      items: [
        { tech: 'Scikit-learn', icon: BrainCircuit, cat: 'ML Library', back: 'Traditional ML modeling including adaptability prediction.' },
        { tech: 'TensorFlow', icon: Network, cat: 'Deep Learning', back: 'Neural network training and complex feature extraction.' },
        { tech: 'YAMNet', icon: Smartphone, cat: 'Edge Audio', back: 'Audio classification and sound localization at the edge.' },
        { tech: 'Gaussian NB', icon: Flower2, cat: 'Algorithm', back: 'Built models achieving 85% accuracy with 13 features.' },
        { tech: 'Feature Eng', icon: Settings, cat: 'Data Prep', back: 'Processing 34,000+ real-world audio samples for robust models.' },
        { tech: 'Prompt Eng', icon: Sparkles, cat: 'LLM Opt', back: 'Optimized prompts to reduce Nokia LLM token usage by 70%.' },
        { tech: 'LLM Integration', icon: Bot, cat: 'Gen AI', back: 'Deployed Factory GPT using RAG for enterprise insights.' },
        { tech: 'RAG', icon: Bot, cat: 'LLM SYSTEMS', back: 'Built enterprise document retrieval and summarization pipelines.', tag: 'NOKIA' },
        { tech: 'PYTORCH', icon: BrainCircuit, cat: 'DEEP LEARNING', back: 'Experimented with neural architectures and model optimization.', tag: 'RESEARCH' },
        { tech: 'TFLITE', icon: Smartphone, cat: 'EDGE AI', back: 'Deployed models under 5MB for on-device inference.', tag: 'SAMSUNG' }
      ]
    },
    {
      category: "Frameworks",
      items: [
        { tech: 'Flask', icon: Server, cat: 'Backend', back: 'Lightweight backend framework powering WealthWise AI API.' },
        { tech: 'Streamlit', icon: LayoutDashboard, cat: 'Data Apps', back: 'Rapid prototyping of interactive AI and ML data dashboards.' },
        { tech: 'ReactJS', icon: Globe, cat: 'Frontend', back: 'Building full-stack, data-heavy interfaces for retail users.' },
        { tech: 'NodeJS', icon: Server, cat: 'Runtime', back: 'Server-side JavaScript environments and automated scripting.' },
        { tech: 'FASTAPI', icon: Server, cat: 'BACKEND APIs', back: 'Built scalable services deployed through container workflows.', tag: 'PRODUCTION' }
      ]
    },
    {
      category: "Databases",
      items: [
        { tech: 'POSTGRESQL', icon: Database, cat: 'RELATIONAL DB', back: 'Powered SmartDesk authentication and ticket workflows.', tag: 'SMARTDESK' },
        { tech: 'MONGODB', icon: Database, cat: 'NOSQL', back: 'Managed flexible document-based application data.', tag: 'DATA' }
      ]
    },
    {
      category: "Systems & Architecture",
      items: [
        { tech: 'REST APIs', icon: Network, cat: 'Integration', back: 'Designed secure endpoints connecting frontend to ML logic.' },
        { tech: 'JWT Auth', icon: Lock, cat: 'Security', back: 'Implemented secure sessions and role-based enterprise access.' },
        { tech: 'Modular Arch', icon: Layers, cat: 'Design', back: 'Scalable system design separating LLM parsing and retrieval.' },
        { tech: 'MICROSERVICES', icon: Layers, cat: 'DISTRIBUTED', back: 'Designed modular services with independent deployment workflows.', tag: 'SCALABLE' },
        { tech: 'WEBSOCKETS', icon: Zap, cat: 'REAL TIME', back: 'Delivered live updates for charging optimization platform.', tag: 'EV HUB' }
      ]
    },
    {
      category: "Tools & DevOps",
      items: [
        { tech: 'Git', icon: GitBranch, cat: 'VCS', back: 'Version control for maintaining collaborative research codebases.' },
        { tech: 'GitHub', icon: Github, cat: 'Hosting', back: 'Open-source contributions and portfolio project management.' },
        { tech: 'Linux', icon: Terminal, cat: 'OS', back: 'Primary environment for deploying and testing ML models.' },
        { tech: 'Oracle Cloud', icon: Cloud, cat: 'Cloud', back: 'Infrastructure (OCI) for large research dataset management.' },
        { tech: 'Docker', icon: Box, cat: 'Containers', back: 'Containerized applications ensuring consistent deployments.' },
        { tech: 'KUBERNETES', icon: Cloud, cat: 'ORCHESTRATION', back: 'Managed scalable deployment and service lifecycle workflows.', tag: 'NOKIA' }
      ]
    }
  ];

  return (
    <PageWrapper>
      <div className="text-center mb-20 text-[#3C2A21]">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ fontFamily: 'serif' }} className="text-5xl font-light italic mb-4">Toolbox.</motion.h2>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="text-xs font-black uppercase tracking-[0.4em] opacity-40">Hover cards to reveal implementation details</motion.p>
      </div>
      <div className="space-y-24">
        {categorizedStack.map((group, idx) => (
          <div key={idx}>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.5 }}
              className="text-2xl font-black uppercase tracking-widest text-[#3C2A21] mb-10 border-b border-[#3C2A21]/10 pb-4"
            >
              {group.category}
            </motion.h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {group.items.map((s, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FlipCard className="h-64"
                    front={
                      <div className="flex flex-col items-center text-[#3C2A21]">
                        <div className="w-14 h-14 bg-[#3C2A21]/5 rounded-2xl flex items-center justify-center mb-4">
                          <s.icon size={24} />
                        </div>
                        <h3 className="text-base leading-tight font-black uppercase tracking-tighter text-center">{s.tech}</h3>
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#A855F7] mt-2 opacity-60">
                          {s.cat}
                        </span>
                      </div>
                    }
                    back={
                      <div className="flex flex-col h-full text-[#3C2A21]">
                        <div className="flex items-center gap-2 mb-3 border-b border-[#3C2A21]/10 pb-3">
                          <BookOpen size={14} className="text-[#A855F7]" />
                          <span className="text-[9px] font-black uppercase tracking-widest opacity-60">System Context</span>
                        </div>
                        <p className="text-[10px] leading-relaxed font-black opacity-80 uppercase tracking-tight flex-1">
                          {s.back}
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-[#A855F7]">
                          <Shield size={10} /> {s.tag || 'ESTABLISHED'}
                        </div>
                      </div>
                    }
                  />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </PageWrapper>
  );
};

const Education = () => {
  const [hoveredCert, setHoveredCert] = useState(null);
  
  const certs = [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      issuer: "Oracle University",
      date: "Oct 2025"
    },
    {
      title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
      issuer: "Oracle University",
      date: "Dec 2025"
    },
    {
      title: "AI-ML Virtual Internship",
      issuer: "Google for Developers × AICTE × EduSkills",
      date: "Jan–Mar 2026"
    },
    {
      title: "Introduction to IoT and Digital Transformation",
      issuer: "Cisco Networking Academy",
      date: "May 2025"
    },
    {
      title: "Programming in Java",
      issuer: "NPTEL (IIT Kharagpur)",
      date: "Jul–Oct 2024"
    },
    {
      title: "Introduction to Machine Learning",
      issuer: "NPTEL (IIT Kharagpur)",
      date: "Jul–Sep 2025"
    }
  ];

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto text-[#3C2A21]">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ fontFamily: 'serif' }} className="text-5xl font-light italic mb-16 text-center">Academy.</motion.h2>
        
        {/* B.Tech Card */}
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="p-12 md:p-20 rounded-[4rem] border-4 border-white bg-[#EADBC8] shadow-2xl relative overflow-hidden mb-16">
          <div className="absolute top-0 right-0 p-10 opacity-5 rotate-12"><GraduationCap size={150} /></div>
          <div className="flex justify-between items-start mb-12 relative z-10">
            <div className="p-6 bg-[#3C2A21] rounded-[2rem] text-white shadow-xl"><GraduationCap size={40} /></div>
            <div className="text-right"><span className="text-5xl font-light italic block"><Counter from={0} to={8.38} decimals={2} /> CGPA</span><span className="text-[10px] font-black opacity-40 uppercase tracking-[0.3em]">Final Assessment</span></div>
          </div>
          <h3 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tighter leading-tight">SRM Institute of Science and Technology</h3>
          <p className="text-xl font-bold opacity-60 mb-10 italic">B.Tech in Computer Science and Engineering (2023 - 2027)</p>
          <div className="p-8 bg-white/40 backdrop-blur-md rounded-[2.5rem] border border-white/50 font-bold opacity-80">Focus on ML/AI research, direction-aware loss optimization, and high-performance system architecture.</div>
        </motion.div>

        {/* Certifications Subsection */}
        <div className="mt-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.5 }}
            className="text-2xl font-black uppercase tracking-widest text-[#3C2A21] mb-8 border-b border-[#3C2A21]/10 pb-4 text-center"
          >
            Certifications
          </motion.h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Vertical Stack of Pills */}
            <div className="lg:col-span-7 flex flex-col gap-3 w-full">
              {certs.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onMouseEnter={() => setHoveredCert(cert)}
                  onMouseLeave={() => setHoveredCert(null)}
                  className="w-full"
                >
                  <div
                    className={`w-full px-6 py-4 rounded-full border transition-all duration-300 flex items-center gap-3 shadow-sm text-left cursor-pointer ${
                      hoveredCert === cert 
                        ? 'border-[#A855F7] text-[#A855F7] bg-[#A855F7]/5' 
                        : 'border-[#D7C3B5] bg-white text-[#3C2A21]'
                    }`}
                  >
                    <Check className="text-[#A855F7] shrink-0" size={14} />
                    <span className="font-bold text-xs tracking-wider uppercase leading-tight">{cert.title}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Detail Card */}
            <div className="lg:col-span-5 flex justify-center items-start h-full lg:sticky lg:top-28 min-h-[260px] w-full">
              <AnimatePresence mode="wait">
                {hoveredCert ? (
                  <motion.div
                    key={hoveredCert.title}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -15, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
                    className="bg-[#EADBC8] border border-[#D7C3B5] rounded-[2.5rem] p-8 shadow-xl text-center w-full max-w-sm text-[#3C2A21]"
                  >
                    <div className="flex flex-col items-center space-y-5">
                      <div className="w-12 h-12 bg-[#3C2A21]/5 rounded-2xl flex items-center justify-center text-[#A855F7]">
                        <Award size={24} />
                      </div>
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#A855F7] block">
                          Credential Verified
                        </span>
                        <h4 className="text-sm font-black uppercase tracking-tighter mt-1 leading-snug">
                          {hoveredCert.title}
                        </h4>
                      </div>
                      <div className="w-full border-t border-[#D7C3B5]/40 pt-5 space-y-3">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold opacity-40 uppercase tracking-wider">Issuer</span>
                          <span className="font-black uppercase tracking-tight">{hoveredCert.issuer}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold opacity-40 uppercase tracking-wider">Date</span>
                          <span className="font-black uppercase tracking-tight">{hoveredCert.date}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    className="border-2 border-dashed border-[#D7C3B5]/50 bg-[#EADBC8]/40 rounded-[2.5rem] p-8 w-full max-w-sm h-[240px] flex flex-col justify-center items-center text-center text-[#3C2A21]"
                  >
                    <Award size={32} className="opacity-30 mb-3" />
                    <p className="text-xs font-black uppercase tracking-widest opacity-40 leading-relaxed">Hover a certification to verify credentials</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

const Contact = () => {
  const [isCopied, setIsCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const copyToClipboard = () => {
    const el = document.createElement('textarea');
    el.value = "+91 8102690585";
    document.body.appendChild(el); el.select(); document.execCommand('copy'); document.body.removeChild(el);
    setIsCopied(true); setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    const templateParams = {
      name: name,
      email: email,
      message: message,
      time: new Date().toLocaleString()
    };

    emailjs.send(
      'service_6xt882l',
      'template_078jbau',
      templateParams,
      'DdTzOPl_HO8-5cL3F'
    )
    .then((response) => {
      setSubmitStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    }, (err) => {
      console.log('FAILED...', err);
      setSubmitStatus('error');
    })
    .finally(() => {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    });
  };

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto text-center text-[#3C2A21]">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ fontFamily: 'serif' }} className="text-6xl md:text-8xl font-light italic mb-16 lowercase tracking-tighter">let's talk.</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
          <motion.a initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} href="mailto:tanvisinghh17@gmail.com" className="p-12 rounded-[3.5rem] bg-white border border-[#D7C3B5] shadow-xl hover:scale-105 transition-all group text-center">
            <Mail size={40} className="mx-auto mb-6 text-[#A855F7]" />
            <h3 className="text-xl font-black uppercase tracking-widest">Email Node</h3>
            <p className="font-bold opacity-40 mt-2">tanvisinghh17@gmail.com</p>
          </motion.a>
          <motion.a initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} href="https://linkedin.com/in/tanvi-singh-511963247" target="_blank" className="p-12 rounded-[3.5rem] bg-[#3C2A21] text-white shadow-xl hover:scale-105 transition-all group text-center">
            <Linkedin size={40} className="mx-auto mb-6 text-[#A855F7]" />
            <h3 className="text-xl font-black uppercase tracking-widest text-white">LinkedIn</h3>
            <p className="font-bold opacity-40 mt-2">Connect Regionally</p>
          </motion.a>
        </div>
        <motion.button initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} onClick={copyToClipboard} className="px-10 py-5 rounded-full border-2 border-dashed border-[#3C2A21]/30 text-[#3C2A21] font-black uppercase tracking-[0.4em] text-xs hover:bg-[#3C2A21]/5 transition-all active:scale-95">
          {isCopied ? "Copied Node" : "+91 8102690585"}
        </motion.button>

        {/* Contact Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="p-10 md:p-16 rounded-[4rem] border border-[#D7C3B5] bg-white shadow-2xl text-left mt-20 max-w-3xl mx-auto"
        >
          <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter text-center">Initiate Connection</h3>
          <p className="text-sm font-bold opacity-60 text-center mb-10">Whether you have a question or just want to say hi, my inbox is always open.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-60">Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="John Doe" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-6 py-4 rounded-[1.5rem] border border-[#D7C3B5] bg-[#FDF6F0]/50 text-[#3C2A21] font-bold placeholder-[#3C2A21]/30 focus:border-[#A855F7] focus:ring-1 focus:ring-[#A855F7] outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest opacity-60">Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="john@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 rounded-[1.5rem] border border-[#D7C3B5] bg-[#FDF6F0]/50 text-[#3C2A21] font-bold placeholder-[#3C2A21]/30 focus:border-[#A855F7] focus:ring-1 focus:ring-[#A855F7] outline-none transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest opacity-60">Message</label>
              <textarea 
                required
                rows={5}
                placeholder="Hello Tanvi..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-6 py-4 rounded-[1.5rem] border border-[#D7C3B5] bg-[#FDF6F0]/50 text-[#3C2A21] font-bold placeholder-[#3C2A21]/30 focus:border-[#A855F7] focus:ring-1 focus:ring-[#A855F7] outline-none transition-all resize-none"
              />
            </div>
            
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#3C2A21] text-white px-10 py-5 rounded-full font-black text-xs tracking-[0.4em] uppercase hover:bg-black transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto text-center cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Sent!' : 'Send Transmission'} <Send size={14} />
                </button>
                <a 
                  href="https://wa.me/918102690585" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-10 py-5 rounded-full border-2 border-[#3C2A21] text-[#3C2A21] bg-transparent font-black uppercase tracking-[0.4em] text-xs hover:bg-[#3C2A21]/5 transition-all active:scale-95 flex items-center justify-center gap-2 w-full sm:w-auto text-center cursor-pointer"
                >
                  WhatsApp Me
                </a>
              </div>
              {submitStatus === 'success' && (
                <p className="text-green-600 text-xs font-bold text-center uppercase tracking-widest mt-2">Transmission successful</p>
              )}
              {submitStatus === 'error' && (
                <p className="text-red-500 text-xs font-bold text-center uppercase tracking-widest mt-2">Transmission failed. Please try again.</p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

const AppContent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();

  const navItems = [
    { label: 'Profile', id: 'home' },
    { label: 'Story', id: 'about' },
    { label: 'Journey', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Toolbox', id: 'tech-stack' },
    { label: 'Academy', id: 'education' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'projects', 'tech-stack', 'education', 'contact'];
      let current = 'home';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 300) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF6F0] text-[#3C2A21] font-sans selection:bg-[#EADBC8] flex flex-col relative overflow-hidden">
      <style>{`.perspective-1500 { perspective: 1500px; } .preserve-3d { transform-style: preserve-3d; } .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; } .rotate-y-180 { transform: rotateY(180deg); } @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } } .animate-spin-slow { animation: spin-slow 12s linear infinite; } @keyframes float-icon-anim { 0% { transform: translate(0, 0) rotate(0deg) scale(1); } 33% { transform: translate(var(--tx), var(--ty)) rotate(120deg) scale(1.2); } 66% { transform: translate(calc(var(--tx) * -0.5), calc(var(--ty) * 1.5)) rotate(240deg) scale(0.8); } 100% { transform: translate(0, 0) rotate(360deg) scale(1); } } .animate-float-icon { animation: float-icon-anim linear infinite; }`}</style>
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#A855F7] origin-left z-[200]" 
        style={{ scaleX: scrollYProgress }} 
      />

      <SubtleNeuralBackground />
      <FloatingIcons />
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-5xl">
        <div className="bg-white/80 backdrop-blur-xl border border-[#D7C3B5] rounded-[2.5rem] px-8 py-5 flex items-center justify-between shadow-2xl">
          <button onClick={() => scrollTo('home')} className="font-black italic text-2xl tracking-tighter hover:text-[#A855F7] transition-colors">Tanvi Singh.</button>
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((link) => (
              <button 
                key={link.id} 
                onClick={() => scrollTo(link.id)} 
                className={`text-[10px] font-black uppercase tracking-[0.25em] transition-all ${activeSection === link.id ? 'text-[#A855F7]' : 'opacity-40 hover:opacity-100'}`}
              >
                {link.label}
              </button>
            ))}
            <div className="flex items-center pl-4 border-l border-[#3C2A21]/10">
              <button onClick={() => scrollTo('contact')} className="bg-[#3C2A21] text-white px-7 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 shadow-lg transition-all flex items-center gap-2">
                LET'S CONNECT <Send size={14} />
              </button>
            </div>
          </div>
          <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-3 bg-[#EADBC8] text-[#3C2A21] rounded-2xl"><Menu /></button>
        </div>
      </nav>
      <main className="flex-1 pt-32 relative z-10">
        <div id="home"><Home /></div>
        <div id="about"><About /></div>
        <div id="experience"><Experience /></div>
        <div id="projects"><Projects /></div>
        <Publications />
        <Achievements />
        <div id="tech-stack"><TechStack /></div>
        <div id="education"><Education /></div>
        <div id="contact"><Contact /></div>
      </main>
      <footer className="py-12 border-t border-black/5 text-center mt-auto relative z-10 text-[#3C2A21]"><p className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30">© 2026 Tanvi Singh • Systems Operational</p></footer>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} className="fixed inset-0 z-[200] bg-[#FDF6F0] flex flex-col p-8 md:p-12 lg:hidden overflow-y-auto">
            <div className="flex justify-between items-center mb-16 md:mb-24"><span className="font-black italic text-3xl text-[#3C2A21]">Tanvi.</span><button onClick={() => setIsMenuOpen(false)} className="p-4 md:p-5 bg-[#3C2A21] text-white rounded-2xl md:rounded-3xl"><X /></button></div>
            <nav className="flex flex-col gap-8 md:gap-10">
              {navItems.concat({ label: "Let's Connect", id: 'contact' }).map((item) => (
                <button key={item.id} onClick={() => scrollTo(item.id)} className="text-left text-[clamp(2.5rem,10vw,3rem)] md:text-5xl font-light italic hover:text-[#A855F7] transition-all uppercase tracking-tighter text-[#3C2A21]" style={{ fontFamily: 'serif' }}>{item.label}.</button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const App = () => (
  <AppContent />
);

export default App;