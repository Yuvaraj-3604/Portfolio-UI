import React, { useState, useEffect } from 'react';
import { Briefcase, Code, User, Download, Calendar, Sparkles, Target, Github, Linkedin, Twitter, Mail, Star, GraduationCap } from 'lucide-react';
import { SiSalesforce } from 'react-icons/si';
import { motion, AnimatePresence } from 'framer-motion';

export const AboutSection = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const achievements = [
    { number: "APAC Region", label: "Agentforce 360 Winner", icon: <Target className="h-5 w-5" />, suffix: "" },
    { number: "5+", label: "Intelligent Projects", icon: <Briefcase className="h-5 w-5" />, suffix: "" },
    { number: "Cert", label: " Salesforce Agentforce Specialist", icon: <Star className="h-5 w-5" />, suffix: "" },
    { number: "Patent", label: "Home Automation AI & Quest Bridge AI", icon: <Sparkles className="h-5 w-5" />, suffix: "" }
  ];

  const techStack = [
    { category: "Salesforce", items: ["Apex", "LWC", "Aura", "Visualforce", "Flows"] },
    { category: "AI & ML", items: ["Python", "Computer Vision", "FastAPI", "n8n"] },
    { category: "Software", items: ["React", "Java", "JavaScript", "MongoDB"] }
  ];

  const features = ["AI Engineer Intern (Microsoft)", "Agentblazer Developer Intern", "Patent Published - AI IoT & Quest Bridge AI", "Salesforce Agentforce Specialist", "Regional Competition Winner"];

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, href: "https://github.com/Yuvaraj-3604" },
    { icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/in/yuvarajperumal/" },
    { icon: <SiSalesforce className="h-5 w-5 text-foreground" />, href: "https://www.salesforce.com/trailblazer/yuvarajperumal364" },
    { icon: <Mail className="h-5 w-5" />, href: "mailto:yuvarajperumal364@gmail.com" }
  ];

  const education = [
    { degree: "B.E. (Electronics and Communication Engineering)", institute: "SNS College of Engineering, Coimbatore", year: "2026 (7.77 CGPA)", icon: <GraduationCap className="h-4 w-4" /> }
  ];

  const tabContent = {
    personal: "Salesforce Developer and Software Developer with a passion for building robust enterprise solutions. I focus on merging efficient software engineering with CRM platforms to solve complex business problems. Based in Coimbatore, Tamil Nadu.",
    professional: "Specialized in Salesforce Development (Apex, LWC) and Software Engineering. I have interned as an AI Engineer at Microsoft/Edunet and as an Agentblazer Developer. My expertise spans cloud, Java, and enterprise automation.",
    approach: "I believe in clean, scalable development. My approach combines robust software engineering principles with Salesforce best practices to create efficient and user-centric enterprise solutions."
  };

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Resume Yuvaraj.pdf';
    link.download = 'Resume_Yuvaraj_Perumal.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="relative py-16 md:py-28 px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-72 sm:w-96 h-72 sm:h-96 bg-primary/5 rounded-full blur-3xl transition-all duration-1000 ease-out" style={{ transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)` }} />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="container mx-auto max-w-7xl relative">
        <div className="text-center mb-16 md:mb-20 px-2 sm:px-6">
          <div className="inline-flex items-center gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-primary/10 border border-primary/20 mb-6 group cursor-pointer">
            <Sparkles className="h-4 sm:h-5 w-4 sm:w-5 text-primary animate-pulse" />
            <span className="text-sm sm:text-base font-semibold text-primary tracking-wide">MY PROFILE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">Innovating at the Intersection of </span>
            <span className="block text-primary">Salesforce & Software</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 md:gap-12">
          <div className="xl:col-span-2 space-y-8">
            <div className="bg-card/50 border border-border rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden group">
              <div className="relative">
                <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                  <div className="relative flex-shrink-0">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl relative">
                      <img src="/Profile-image.jpg" alt="Yuvaraj Perumal V" className="w-full h-full object-cover" />
                    </div>
                  </div>

                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">Yuvaraj Perumal V</h2>
                    <p className="text-primary text-base sm:text-lg font-semibold mb-3 sm:mb-4">Salesforce & Software Developer</p>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                      {achievements.map((achievement, index) => (
                        <div key={index} className="p-2 sm:p-3 rounded-xl bg-background/50 border border-border transition-all duration-300 hover:scale-105 hover:border-primary/30">
                          <div className="flex items-center gap-2 justify-center md:justify-start">
                            {achievement.icon}
                            <div>
                              <div className="font-bold text-[10px] sm:text-sm">{achievement.number}</div>
                              <div className="text-[8px] sm:text-[10px] text-muted-foreground uppercase">{achievement.label}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row border-b border-border mb-4 sm:mb-6 mt-6">
                  {['personal', 'professional', 'approach'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 sm:py-3 px-2 sm:px-4 text-sm sm:text-base font-medium transition-all duration-300 ${activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                <div className="min-h-[100px]">
                  <AnimatePresence mode="sync">
                    <motion.p
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed"
                    >
                      {tabContent[activeTab]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="bg-card/50 border border-border rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:shadow-3xl hover:border-primary/40">
              <h3 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                <Code className="h-4 sm:h-6 w-4 sm:w-6 text-primary" />Tech Arsenal
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {techStack.map((stack, index) => (
                  <div key={index} className="bg-background/50 border border-border rounded-2xl p-4 sm:p-6 transition-all duration-300 hover:border-primary/30 group">
                    <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                      <h4 className="font-semibold text-sm sm:text-lg">{stack.category}</h4>
                    </div>
                    <div className="space-y-1 sm:space-y-2">
                      {stack.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />{item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 sm:space-y-8">
            <div className="bg-card/50 border border-border rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
              <h3 className="text-lg sm:text-2xl font-bold mb-4 sm:mb-6 text-center">Education</h3>
              <div className="space-y-4">
                {education.map((edu, index) => (
                  <div key={index} className="p-4 bg-background/50 rounded-xl border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      {edu.icon}
                      <span className="font-bold text-sm">{edu.degree}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{edu.institute}</p>
                    <p className="text-xs font-semibold text-primary mt-1">{edu.year}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <button onClick={handleDownload} className="w-full p-3 sm:p-4 bg-primary text-primary-foreground rounded-xl text-center font-semibold transition-all duration-300 hover:bg-primary/90 hover:scale-105 flex items-center justify-center gap-3">
                  <Download className="h-4 sm:h-5 w-4 sm:w-5" />Download Full Resume
                </button>
                <div className="flex justify-center gap-4 mt-4">
                  {socialLinks.map((social, index) => (
                    <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="p-2 bg-background rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110">{social.icon}</a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-card/50 border border-border rounded-3xl p-4 sm:p-6 backdrop-blur-xl shadow-2xl">
              <h3 className="text-base sm:text-xl font-bold mb-3 sm:mb-4 flex items-center gap-2"><Star className="h-4 sm:h-5 w-4 sm:w-5 text-primary" />Key Milestones</h3>
              <div className="space-y-2 sm:space-y-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 sm:gap-3 p-1 sm:p-2 rounded-lg transition-all duration-300 hover:bg-background/50">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" /><span className="text-xs sm:text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
