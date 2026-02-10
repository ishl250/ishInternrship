/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Code, Shield, Server, Layout, Cloud, Smartphone, 
  GraduationCap, Users, Briefcase, Award, ArrowRight,
  Globe, Zap, MousePointer2, ChevronDown, MessageCircle,
  Linkedin, Twitter, Instagram, Camera, Cpu, Terminal,
  Video, Monitor, Building2, ExternalLink, Sparkles,
  Database, Binary, Activity, Layers, PenTool, BarChart3,
  FlaskConical, Settings, TrendingUp, BriefcaseBusiness
} from 'lucide-react';
import { MdWebStories } from 'react-icons/md';

/**
 * CUSTOM 3D TILT HOVER COMPONENT
 */
const TiltCard = ({ children, className = "", intensity = 10 }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / intensity;
    const rotateY = (centerX - x) / intensity;
    setRotate({ x: rotateX, y: rotateY });
  };

  const onMouseLeave = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
      className={`relative group bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 hover:border-cyan-500/50 transition-colors ${className}`}
    >
      <div style={{ transform: 'translateZ(50px)' }}>{children}</div>
    </motion.div>
  );
};

const TRACKS = [
  { title: "Web Development", icon: <Globe className="w-8 h-8 text-cyan-400" />, desc: "Master modern frameworks like React and Next.js.", duration: "12 Weeks", level: "Beginner+", applied: 142 },
  { title: "Mobile App Dev", icon: <Smartphone className="w-8 h-8 text-purple-400" />, desc: "Build cross-platform apps with Flutter or React Native.", duration: "14 Weeks", level: "Intermediate", applied: 89 },
  { title: "Cybersecurity", icon: <Shield className="w-8 h-8 text-red-400" />, desc: "Protect systems from vulnerabilities and threats.", duration: "16 Weeks", level: "Advanced", applied: 64 },
  { title: "Backend/API", icon: <Server className="w-8 h-8 text-green-400" />, desc: "Architect scalable server-side solutions.", duration: "12 Weeks", level: "Intermediate", applied: 112 },
  { title: "Cloud/DevOps", icon: <Cloud className="w-8 h-8 text-blue-400" />, desc: "Deploy and manage infrastructure on AWS/Azure.", duration: "14 Weeks", level: "Advanced", applied: 45 },
  { title: "UI/UX Design", icon: <Layout className="w-8 h-8 text-pink-400" />, desc: "Create high-fidelity prototypes and user journeys.", duration: "10 Weeks", level: "All Levels", applied: 198 },
];

const FUTURE_TRACKS = [
  { title: "App Development", icon: <Smartphone size={20} /> },
  { title: "Artificial Intelligence", icon: <Sparkles size={20} /> },
  { title: "AutoCAD", icon: <Layers size={20} /> },
  { title: "Backend Development", icon: <Server size={20} /> },
  { title: "Bioinformatics", icon: <Activity size={20} /> },
  { title: "Biotechnology", icon: <FlaskConical size={20} /> },
  { title: "Blockchain Development", icon: <Binary size={20} /> },
  { title: "Power BI", icon: <BarChart3 size={20} /> },
  { title: "Python Programming", icon: <Terminal size={20} /> },
  { title: "Robotics & Automation", icon: <Settings size={20} /> },
  { title: "Stock Market & Trading", icon: <TrendingUp size={20} /> },
  { title: "UI/UX Design", icon: <PenTool size={20} /> },
  { title: "Business Strategy", icon: <BriefcaseBusiness size={20} /> },
  { title: "C Programming", icon: <Code size={20} /> },
  { title: "C++ Programming", icon: <Cpu size={20} /> },
  { title: "Civil Engineering", icon: <Building2 size={20} /> },
  { title: "Cloud Computing", icon: <Cloud size={20} /> },
  { title: "Content Writing", icon: <PenTool size={20} /> },
  { title: "Cyber Security", icon: <Shield size={20} /> },
  { title: "Data Analytics", icon: <Database size={20} /> },
  { title: "Data Science", icon: <BarChart3 size={20} /> },
  { title: "DevOps", icon: <Terminal size={20} /> },
  { title: "Digital Marketing", icon: <Globe size={20} /> },
  { title: "Finance Analysis", icon: <TrendingUp size={20} /> },
  { title: "Frontend Development", icon: <Layout size={20} /> },
  { title: "Full Stack Development", icon: <Layers size={20} /> },
  { title: "Graphic Designing", icon: <PenTool size={20} /> },
  { title: "Human Resource", icon: <Users size={20} /> },
  { title: "Internet of Things", icon: <Cpu size={20} /> },
  { title: "Java Programming", icon: <Code size={20} /> },
  { title: "Machine Learning", icon: <Sparkles size={20} /> },
  { title: "Mechanical Design", icon: <Settings size={20} /> },
  { title: "Pharma Research", icon: <FlaskConical size={20} /> }
];

const AUDIENCE = [
  { type: "Students", icon: <GraduationCap />, list: ["University students seeking credits", "Exposure to local tech scene"] },
  { type: "Graduates", icon: <Briefcase />, list: ["Bridge the gap to employment", "Portfolio building"] },
  { type: "Self-taught", icon: <Code />, list: ["Validate your skills", "Industry mentorship"] },
  { type: "Switchers", icon: <Users />, list: ["Guided path into tech", "Networking opportunities"] },
];

const STEPS = [
  { id: "01", title: "Apply", desc: "Select your track and submit your profile." },
  { id: "02", title: "Get Mentor", desc: "Paired with a senior dev from Rwanda's top firms." },
  { id: "03", title: "Work on Projects", desc: "Build production-ready code for real clients." },
  { id: "04", title: "Certificate", desc: "Earn verified credentials for your career." },
];

const SOCIAL_LINKS = [
  { name: "WhatsApp", icon: <MessageCircle size={20} />, url: "https://wa.me/+250787377750", color: "hover:bg-green-500/20 hover:text-green-400" },
  { name: "LinkedIn", icon: <Linkedin size={20} />, url: "https://www.linkedin.com/company/ishconnect", color: "hover:bg-blue-600/20 hover:text-blue-400" },
  { name: "Twitter", icon: <Twitter size={20} />, url: "https://twitter.com/ishconnect", color: "hover:bg-sky-400/20 hover:text-sky-400" },
  { name: "Instagram", icon: <Instagram size={20} />, url: "https://instagram.com/ishconnect_1", color: "hover:bg-pink-500/20 hover:text-pink-400" },
];

const ACTIVITIES = [
  { title: "Virtual Stand-ups", img: "../assets/A1.png", size: "md:col-span-2" },
  { title: "Mentor Feedback", img: "../assets/A17.png", size: "" },
  { title: "Tech Workshops", img: "../assets/A11.png", size: "" },
  { title: "Real-world Projects", img: "../assets/A12.png", size: "md:col-span-2" },
];

const PARTNERS = [
  "Google for Startups", "AWS Activate", "Microsoft Skills", "Andela", "Irembo", "Bank of Kigali", "MTN Rwanda", "KLab", "Westerwelle Startup Haus"
];

export default function App() {
  const tracksRef = useRef(null);
  const scrollToTracks = () => tracksRef.current?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="bg-[#020617] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-300 min-h-screen font-sans antialiased overflow-x-hidden">
      
      {/* GLOBAL STYLES FOR ANIMATIONS */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 mb-6 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-medium">
              Now accepting applications for 2026
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-500">
              IshConnect Online <br />
              <span className="text-cyan-400">Internship Programs</span>
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
              Gain real-world experience, work on industry-grade projects, and learn from top mentors — <span className="text-white font-semibold italic">100% remote</span> via Google Meet and Zoom.
            </p>
            <div className="flex flex-wrap gap-5">
              <a 
                href="https://forms.gle/u8FJtXiEa92g6i2t6" 
                className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-2xl shadow-lg shadow-cyan-900/20 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center gap-2"
              >
                Apply Now <ArrowRight size={18} />
              </a>
              <button 
                onClick={scrollToTracks}
                className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white font-bold rounded-2xl border border-slate-700 transition-all flex items-center gap-2"
              >
                Learn More <ChevronDown size={18} />
              </button>
            </div>


             <div className="flex flex-wrap gap-5 mt-5">
              <a 
                href="https://ishconnect.vercel.app" 
                className="px-8 py-4 bg-transparent hover:bg-gray-600 text-white font-bold rounded-2xl shadow-lg shadow-cyan-900/20 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center gap-2"
              >
                View On Website <MdWebStories size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="relative w-full aspect-square flex items-center justify-center">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute w-full h-full border-2 border-dashed border-cyan-500/10 rounded-full" />
              {[Cpu, Terminal, Globe, Smartphone].map((Icon, idx) => (
                <motion.div
                  key={idx}
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 4 + idx, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className={`absolute p-4 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl text-cyan-400 shadow-2xl z-30
                    ${idx === 0 ? 'top-10 left-10' : idx === 1 ? 'bottom-10 right-10' : idx === 2 ? 'top-1/2 -right-10' : 'bottom-1/4 -left-10'}
                  `}
                >
                  <Icon size={24} />
                </motion.div>
              ))}
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="z-20 p-8 bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`h-16 w-16 rounded-2xl bg-gradient-to-br flex items-center justify-center ${i % 2 === 0 ? 'from-cyan-500/20 to-blue-500/20' : 'from-purple-500/20 to-pink-500/20'}`}>
                       <Zap className={i % 2 === 0 ? 'text-cyan-400' : 'text-purple-400'} />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PARTNERS SLIDING ANIMATION */}
      <section className="py-16 relative z-10 bg-slate-900/30 border-y border-slate-800/50">
        <div className="container mx-auto px-6 mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-slate-500">Trusted by & Partnered with</p>
        </div>
        <div className="flex overflow-hidden relative group">
          <div className="flex animate-scroll whitespace-nowrap gap-12 py-4">
            {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-3 px-8 py-3 bg-slate-800/30 border border-slate-700/50 rounded-2xl text-slate-400 font-bold hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-default"
              >
                <Building2 size={20} className="text-slate-600 group-hover:text-cyan-500/50" />
                {partner}
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#020617] to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#020617] to-transparent z-20 pointer-events-none" />
        </div>
      </section>

      {/* VIRTUAL COLLABORATION SECTION */}
      <section className="py-12 px-6 relative z-10">
        <div className="container mx-auto">
           <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 overflow-hidden">
              <div className="flex-1 space-y-6">
                <div className="inline-flex gap-2 p-1 px-4 bg-cyan-500/10 rounded-full border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest">
                  <Video size={14} /> 100% Online
                </div>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">Collaborate from Anywhere</h2>
                <p className="text-slate-400">Our program is designed for the modern era. We use industry-standard tools for seamless remote collaboration, ensuring distance is never a barrier to learning.</p>
                <div className="flex gap-8 items-center pt-4">
                   <div className="flex flex-col items-center">
                      <div className="h-14 w-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 mb-2">
                         <img src="https://upload.wikimedia.org/wikipedia/commons/9/9b/Google_Meet_icon_%282020%29.svg" alt="Meet" className="h-8 w-8" />
                      </div>
                      <span className="text-xs text-slate-500 font-bold uppercase">Meet</span>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="h-14 w-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 mb-2">
                         <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Zoom_Communications_Logo.svg" alt="Zoom" className="h-4 w-auto px-2" />
                      </div>
                      <span className="text-xs text-slate-500 font-bold uppercase">Zoom</span>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="h-14 w-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 mb-2">
                         <Monitor className="text-cyan-400" size={24} />
                      </div>
                      <span className="text-xs text-slate-500 font-bold uppercase">Screen Share</span>
                   </div>
                </div>
              </div>
              <div className="flex-1 relative">
                 <div className="absolute -inset-4 bg-cyan-500/20 blur-3xl rounded-full opacity-50" />
                 <img 
                   src="../assets/A10.png" 
                   alt="Remote Team" 
                   className="relative rounded-3xl border border-white/10 shadow-2xl"
                 />
              </div>
           </div>
        </div>
      </section>

      {/* INTERACTIVE ACTIVITY GALLERY */}
      <section className="py-24 px-6 relative z-10 overflow-hidden">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4 flex items-center gap-3">
                <Camera className="text-cyan-400" /> Life at IshConnect
              </h2>
              <p className="text-slate-400 max-w-xl">Take a peek at how our interns collaborate, learn, and build the future of tech in Rwanda and beyond.</p>
            </div>
            <div className="flex gap-12 border-l border-slate-800 pl-8">
              {[
                { label: "Active Interns", val: "250+" },
                { label: "Mentors", val: "45" }
              ].map((s, i) => (
                <div key={i}>
                  <div className="text-3xl font-black text-cyan-400">{s.val}</div>
                  <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACTIVITIES.map((act, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 0.98 }}
                className={`relative group overflow-hidden rounded-[2.5rem] border border-slate-800 ${act.size} h-[300px]`}
              >
                <img 
                  src={act.img} 
                  alt={act.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h4 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{act.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIVE INTERNSHIP TRACKS */}
      <section ref={tracksRef} className="py-24 px-6 relative z-10">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Our Tracks</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Choose a path that aligns with your career goals.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
            {TRACKS.map((track, idx) => (
              <TiltCard key={idx} className="flex flex-col h-full">
                <div className="absolute -top-3 -right-3 z-20">
                  <motion.div initial={{ scale: 0.5, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} className="relative group/counter">
                    <div className="absolute inset-0 bg-cyan-500 blur-lg opacity-40 group-hover/counter:opacity-60 transition-opacity" />
                    <div className="relative bg-slate-900 border border-cyan-500/50 rounded-xl px-3 py-1.5 shadow-2xl flex flex-col items-center min-w-[60px]">
                      <span className="text-[10px] uppercase font-black text-cyan-500/70 tracking-tighter leading-none mb-1">Applied</span>
                      <span className="text-lg font-black text-white leading-none">{track.applied}</span>
                    </div>
                  </motion.div>
                </div>

                <div className="mb-6 inline-block p-4 bg-slate-800/50 rounded-2xl w-fit">{track.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{track.title}</h3>
                <p className="text-slate-400 mb-8 flex-grow">{track.desc}</p>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-4 border-y border-slate-800 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                    <span className="text-cyan-400">{track.duration}</span>
                    <span>{track.level}</span>
                  </div>
                  
                  <a href={`https://forms.gle/u8FJtXiEa92g6i2t6`} className="w-full py-4 bg-white/5 hover:bg-cyan-500 text-white hover:text-slate-950 font-bold rounded-2xl border border-white/10 hover:border-cyan-400 transition-all flex items-center justify-center gap-2 group/btn">
                    Apply Now <ExternalLink size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* NEW: FUTURE & SPECIALIZED TRACKS SECTION (4 COLUMNS) */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-3">
              <Sparkles className="text-purple-400" /> Future & Specialized Tracks
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Coming soon. Express your interest to prioritize these features.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {FUTURE_TRACKS.map((track, idx) => (
              <TiltCard key={idx} intensity={25} className="!p-5 border-slate-800/40 hover:border-purple-500/40 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-800/50 rounded-xl text-purple-400 group-hover:scale-110 transition-transform">
                    {track.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors leading-tight mb-1">
                      {track.title}
                    </h4>
                    <a 
                      href={`https://forms.gle/u8FJtXiEa92g6i2t6`}
                      className="text-[10px] text-cyan-400/70 hover:text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1 group/link"
                    >
                      Notify Me <ArrowRight size={10} className="group-hover/link:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN APPLY */}
      <section className="py-24 px-6 relative z-10 bg-slate-900/20">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold">Open to All Talents</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {AUDIENCE.map((item, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.05 }} className="p-6 bg-slate-800/30 border border-slate-700/50 rounded-2xl">
                    <div className="text-cyan-400 mb-4">{item.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{item.type}</h4>
                    <ul className="text-sm text-slate-400 space-y-1">{item.list.map((l, i) => <li key={i}>• {l}</li>)}</ul>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-cyan-600/20 to-purple-600/20 rounded-[4rem] p-1 h-full">
               <div className="bg-slate-950 rounded-[3.8rem] p-12 h-full flex items-center justify-center text-center">
                 <div>
                    <div className="w-24 h-24 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-cyan-400"><Users size={48} /></div>
                    <h3 className="text-3xl font-bold mb-4">Joining a Community</h3>
                    <p className="text-slate-400">Join over 200+ previous interns who have transitioned into high-paying tech roles.</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 relative z-10">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-20">The Journey</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {STEPS.map((step, idx) => (
              <div key={idx} className="relative group">
                <div className="text-6xl font-black text-slate-800 group-hover:text-cyan-500/20 transition-colors mb-4">{step.id}</div>
                <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                {idx < 3 && <div className="hidden md:block absolute top-12 -right-4 w-8 border-t-2 border-dashed border-slate-800" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 px-6 relative">
        <div className="container mx-auto max-w-5xl bg-gradient-to-r from-cyan-600 to-blue-700 rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10"><Zap size={200} /></div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Ready to start?</h2>
          <p className="text-cyan-100 mb-10 text-lg relative z-10">Applications close soon. Join the next cohort.</p>
          <motion.a href="https://forms.gle/u8FJtXiEa92g6i2t6" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block px-12 py-5 bg-white text-cyan-700 font-bold rounded-2xl shadow-xl relative z-10">
            Apply Now
          </motion.a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-6 border-t border-slate-800 bg-slate-950/50 backdrop-blur-md">
        <div className="container mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <h3 className="text-2xl font-bold mb-6 text-cyan-400">IshConnect</h3>
            <p className="text-slate-500 max-w-sm mb-6">Connecting Rwandan talents with global opportunities through mentorship and practical experience.</p>
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`h-11 w-11 bg-slate-800/50 rounded-xl flex items-center justify-center transition-all ${social.color}`}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Home</a></li>
              <li><a href="ishconnect.vercel.app" className="hover:text-cyan-400 transition-colors">Curriculum</a></li>
              <li><a href="ishconnect.vercel.app" className="hover:text-cyan-400 transition-colors">Mentors</a></li>
              <li><a href="https://wa.me/+250787377750" className="text-green-500 font-medium hover:underline">WhatsApp Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Social Channel</h4>
            <p className="text-sm text-slate-500 mb-4">Join our community for daily updates and tech tips.</p>
            <a 
              href="https://www.whatsapp.com/channel/0029VbBnQXUIiRolsnc4XK40" 
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600/10 border border-green-600/30 text-green-500 rounded-xl hover:bg-green-600/20 transition-all text-sm font-bold"
            >
              <MessageCircle size={18} /> Join Channel
            </a>
          </div>
        </div>
        <div className="container mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs">
          © 2026 IshConnect. All rights reserved.
        </div>
      </footer>

      {/* FLOATING WHATSAPP CTA FOR MOBILE */}
      <AnimatePresence>
        <motion.div initial={{ y: 100 }} animate={{ y: 0 }} className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          <a href="https://wa.me/+250787377750" className="p-4 bg-green-500 text-white rounded-2xl shadow-2xl shadow-green-500/40 hover:scale-110 transition-transform">
            <MessageCircle size={24} />
          </a>
          <a href="https://forms.gle/u8FJtXiEa92g6i2t6" className="lg:hidden flex items-center gap-3 bg-cyan-500 text-white font-bold p-4 rounded-2xl shadow-2xl shadow-cyan-500/40">
            <Zap size={20} /> Apply
          </a>
        </motion.div>
      </AnimatePresence>

    </div>
  );
}