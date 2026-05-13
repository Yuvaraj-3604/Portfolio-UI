import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Monitor, Zap, Database, Workflow } from "lucide-react";

// Import existing icons
import nodejsIcon from "@/assets/icons/nodejs.png";
import mongodbIcon from "@/assets/icons/mongodb.png";
import postgresqlIcon from "@/assets/icons/postgresql.png";
import { SiSalesforce, SiPython, SiReact, SiJavascript, SiTailwindcss, SiHtml5, SiCss3, SiAmazonwebservices, SiGit, SiGithub } from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

const skills = [
  // Salesforce
  { name: "Apex", level: 80, category: "salesforce", icon: SiSalesforce },
  { name: "LWC", level: 80, category: "salesforce", icon: SiSalesforce },
  { name: "Aura", level: 80, category: "salesforce", icon: SiSalesforce },
  { name: "Flows", level: 80, category: "salesforce", icon: SiSalesforce },
  { name: "Visualforce", level: 80, category: "salesforce", icon: SiSalesforce },


  // AI & ML
  { name: "Python", level: 80, category: "ai", icon: SiPython },
  { name: "ML Models", level: 75, category: "ai", icon: Brain },
  { name: "Comp Vision", level: 65, category: "ai", icon: Monitor },
  { name: "FastAPI", level: 75, category: "ai", icon: Zap },
  { name: "n8n", level: 80, category: "ai", icon: Workflow },

  // Web & Software
  { name: "React.js", level: 70, category: "software", icon: SiReact },
  { name: "Java", level: 70, category: "software", icon: FaJava },
  { name: "JavaScript", level: 70, category: "software", icon: SiJavascript },
  { name: "Tailwind CSS", level: 70, category: "software", icon: SiTailwindcss },
  { name: "HTML5", level: 85, category: "software", icon: SiHtml5 },
  { name: "CSS3", level: 85, category: "software", icon: SiCss3 },
  { name: "SQL", level: 70, category: "software", icon: Database },

  // Tools & Cloud
  { name: "AWS", level: 65, category: "tools", icon: SiAmazonwebservices },
  { name: "Git", level: 85, category: "tools", icon: SiGit },
  { name: "GitHub", level: 85, category: "tools", icon: SiGithub },
  { name: "VS Code", level: 95, category: "tools", icon: VscCode }
];

const categories = [
  { id: "all", label: "All Skills", color: "bg-gradient-to-r from-purple-500 to-pink-500" },
  { id: "salesforce", label: "Salesforce", color: "bg-gradient-to-r from-blue-500 to-sky-500" },
  { id: "ai", label: "AI & ML", color: "bg-gradient-to-r from-emerald-500 to-green-500" },
  { id: "software", label: "Software", color: "bg-gradient-to-r from-indigo-500 to-purple-500" },
  { id: "tools", label: "Tools", color: "bg-gradient-to-r from-orange-500 to-yellow-500" },
];

const iconImages = {
  nodejs: nodejsIcon,
  mongodb: mongodbIcon,
  postgresql: postgresqlIcon,
};

const SkillBar = ({ level }) => (
  <div className="w-full h-3 bg-secondary/20 rounded-full overflow-hidden">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${level}%` }}
      transition={{ duration: 1.5, delay: 0.2 }}
      className={`h-full rounded-full ${
        level > 85 ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 
        level > 70 ? 'bg-gradient-to-r from-blue-400 to-sky-500' : 
        'bg-gradient-to-r from-amber-400 to-orange-500'
      }`}
    />
  </div>
);

const InfiniteScrollSkills = ({ skills }) => {
  const duplicatedSkills = [...skills, ...skills];
  
  return (
    <div className="overflow-hidden py-8">
      <motion.div
        className="flex gap-8 mb-8"
        animate={{ x: ["0%", "-100%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {duplicatedSkills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div key={`${skill.name}-${index}`} className="flex-shrink-0 flex flex-col items-center gap-2">
              <div className="w-16 h-16 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                {typeof skill.icon === "string" ? (
                  <img src={iconImages[skill.icon]} alt={skill.name} className="w-8 h-8 object-contain" />
                ) : (
                  <Icon className="w-8 h-8 text-foreground" />
                )}
              </div>
              <span className="text-sm font-medium text-center">{skill.name}</span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredSkills = skills.filter(skill => 
    activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-28 px-4 bg-gradient-to-br from-background via-secondary/5 to-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80">
            Expertise & Proficiencies
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Specialized in Salesforce ecosystem, Software Engineering, and full-stack development.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-medium border border-transparent hover:shadow-lg transition-all ${
                activeCategory === category.id
                  ? `${category.color} text-white shadow-md`
                  : "bg-secondary/50 text-foreground hover:bg-secondary/70"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {activeCategory === "all" ? (
          <InfiniteScrollSkills skills={skills} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
                  {filteredSkills.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="bg-card p-6 rounded-2xl border border-border/30 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-lg group"
                      >
                        <div className="flex items-start gap-4 mb-5">
                          <div className="w-12 h-12 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center">
                            {typeof skill.icon === "string" ? (
                              <img src={iconImages[skill.icon]} alt={skill.name} className="w-6 h-6 object-contain" />
                            ) : (
                              <Icon className="w-6 h-6 text-foreground" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-2">
                              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                                {skill.name}
                              </h3>
                              <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                                skill.level > 85 ? 'bg-emerald-500/10 text-emerald-500' : 
                                skill.level > 70 ? 'bg-sky-500/10 text-sky-500' : 
                                'bg-pink-500/10 text-pink-500'
                              }`}>
                                {skill.level}%
                              </span>
                            </div>
                            <SkillBar level={skill.level} />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};