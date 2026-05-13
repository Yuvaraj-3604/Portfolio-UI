import { ArrowRight, ExternalLink, Github, ChevronUp, Star, Code, ChevronDown, MoveRight, Filter, Sparkles, Award, Zap, Play, Eye, Calendar, Users, X } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "AI-powered Salesforce CRM",
    category: "Salesforce & AI",
    description: "Automated lead scoring and customer engagement using Apex, Flows, and dynamic formulas, improving data accuracy and sales productivity.",
    image: "/projects/project-salesforce.png",
    video: "#",
    tags: ["Apex", "LWC", "Flows", "SOQL", "AI Lead Scoring"],
    demoUrl: "https://www.salesforce.com/trailblazer/yuvarajperumal364",
    githubUrl: "https://github.com/Yuvaraj-3604",
    featured: true,
    accentColor: "from-blue-500 to-sky-600",
    status: "Live",
    highlights: ["AI Lead Scoring", "Automated Engagement", "Data Accuracy Optimization"]
  },
  {
    id: 2,
    title: "Quality Checker AI",
    category: "AI & Computer Vision",
    description: "Built an AI-driven quality detection system to identify defects in images and text using workflow automation and n8n.",
    image: "/projects/project-ai-checker.png",
    video: "#",
    tags: ["Python", "Computer Vision", "n8n", "AI Models"],
    demoUrl: "#",
    githubUrl: "https://github.com/Yuvaraj-3604",
    featured: true,
    accentColor: "from-emerald-500 to-teal-600",
    status: "Live",
    highlights: ["Defect Detection", "Automated Quality Checks", "n8n Workflow"]
  },
  {
    id: 3,
    title: "Headphones Home Automation",
    category: "IoT & AI",
    description: "Designed an AI-based home automation system controlled through headphone interactions. Patent Published.",
    image: "/projects/project-iot.png",
    video: "#",
    tags: ["Python", "AI Models", "IoT Concepts", "Patent Pending"],
    demoUrl: "#",
    githubUrl: "https://github.com/Yuvaraj-3604",
    featured: true,
    accentColor: "from-purple-500 to-indigo-600",
    status: "Patent Published",
    highlights: ["Headphone Control", "IoT Integration", "Proprietary AI Logic"]
  },
  {
    id: 4,
    title: "Quest Bridge AI",
    category: "AI & Gamification",
    description: "Designed an AI-based Event Monitoring system with an AI gamification challenge to enhance user participation.",
    image: "/projects/quest-bridge-ai.png", 
    video: "#",
    tags: ["AI Event Monitoring", "Gamification", "Python"],
    demoUrl: "#",
    githubUrl: "https://github.com/Yuvaraj-3604",
    accentColor: "from-amber-500 to-orange-600",
    status: "Live",
    highlights: ["Event Monitoring", "Gamified Participation", "User Behavior AI"]
  },
  {
    id: 5,
    title: "Approval Process Automation",
    category: "Enterprise Automation",
    description: "Developed multi-step approval workflows for research proposals using Flows, queues, and delegated approvers in Salesforce.",
    image: "/projects/project-salesforce.png",
    video: "#",
    tags: ["Salesforce Flows", "Business Logic", "Enterprise CRM"],
    demoUrl: "https://www.salesforce.com/trailblazer/yuvarajperumal364",
    githubUrl: "https://github.com/Yuvaraj-3604",
    accentColor: "from-rose-500 to-pink-600",
    status: "Live",
    highlights: ["Workflow Optimization", "Delegated Approvals", "Scalable Logic"]
  }
];

const categoryColors = {
  "Salesforce & AI": "from-blue-500/20 to-sky-600/20 text-blue-600 border-blue-500/30",
  "AI & Computer Vision": "from-emerald-500/20 to-teal-600/20 text-emerald-600 border-emerald-500/30",
  "IoT & AI": "from-purple-500/20 to-indigo-600/20 text-purple-600 border-purple-500/30",
  "AI & Gamification": "from-amber-500/20 to-orange-600/20 text-amber-600 border-amber-500/30",
  "Enterprise Automation": "from-rose-500/20 to-pink-600/20 text-rose-600 border-rose-500/30"
};

export const ProjectsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
  
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

  const categories = ["All", ...new Set(projects.map(project => project.category))];

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setShowAll(false);
  };

  const handleVideoPlay = (project) => {
    if (project.video !== "#") {
      setSelectedVideo(project);
    }
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
  };

  const ProjectHighlights = ({ highlights }) => (
    <div className="space-y-2">
      {highlights.map((highlight, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
          <span className="text-muted-foreground">{highlight}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section 
      id="projects" 
      className="relative min-h-screen py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
      ref={sectionRef}
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            My Innovations
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Intelligent
            <span className="block text-primary">Solutions</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of AI engineering, Salesforce automation, and IoT research projects.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilterChange(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeFilter === category
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="relative bg-background border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    <div className="absolute top-3 right-3">
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-md border ${
                        project.status === "Live" 
                          ? "bg-emerald-500/20 text-emerald-600 border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-600 border-amber-500/30"
                      }`}>
                        {project.status.toUpperCase()}
                      </div>
                    </div>

                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-md border ${categoryColors[project.category]}`}>
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {project.video !== "#" && (
                        <button onClick={() => handleVideoPlay(project)} className="p-3 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 transition-all">
                          <Play size={20} />
                        </button>
                      )}
                      <a href={project.githubUrl} target="_blank" className="p-3 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-sm hover:bg-white/30 transition-all">
                        <Github size={20} />
                      </a>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">{project.description}</p>
                    
                    <div className="mb-6">
                      <ProjectHighlights highlights={project.highlights} />
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="px-2 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-bold border border-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-border">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
                          project.demoUrl === "#" ? "bg-muted text-muted-foreground cursor-not-allowed" : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
                        }`}
                        onClick={(e) => project.demoUrl === "#" && e.preventDefault()}
                      >
                        <Eye size={16} />
                        {project.demoUrl === "#" ? "Private Repo" : "Live View"}
                      </a>
                    </div>
                  </div>
                  <div className={`h-1.5 bg-gradient-to-r ${project.accentColor}`} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        {filteredProjects.length > 3 && (
          <div className="text-center mt-16">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg"
            >
              {showAll ? <ChevronUp size={18} /> : <>View More <ArrowRight size={18} /></>}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};