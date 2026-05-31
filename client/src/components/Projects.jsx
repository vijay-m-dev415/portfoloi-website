import React, { useState, useEffect } from 'react';
import { ExternalLink, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fallbackProjects = [
    {
      _id: 'fallback_1',
      title: '🔥 IoT Gas Leakage Detector',
      description: 'An automated safety system built with MQ-5 gas sensors and ESP8266 microcontrollers. Triggers high-pitch buzzers, flashes indicator LEDs, and broadcasts real-time telemetry/SMS alerts over Wi-Fi when hydrocarbon gases (LPG/CNG) exceed safe PPM thresholds.',
      techStack: ['IoT', 'Arduino C++', 'ESP8266', 'MQ-5 Sensor', 'Blynk API'],
      githubLink: 'https://github.com/vijaymalviya/gas-leakage-detector',
      liveLink: '',
      imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    },
    {
      _id: 'fallback_2',
      title: '🚨 Industrial Smoke & Fire Alarm',
      description: 'Designed a fail-safe smoke detection circuit featuring secondary flame-sensors. Integrates with pneumatic shut-off valve relays to instantly isolate fuel pipes or domestic PNG supply line feeds the moment combustion hazards are verified.',
      techStack: ['Circuit Design', 'Flame Sensor', 'Relay Switching', 'Industrial Safety'],
      githubLink: 'https://github.com/vijaymalviya/smoke-detector',
      liveLink: '',
      imageUrl: 'https://images.unsplash.com/photo-1598153346810-860daa814c4b?auto=format&fit=crop&w=600&q=80',
    },
  ];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${API_URL}/projects`);
        const data = await res.json();
        if (data.success && data.data.length > 0) {
          setProjects(data.data);
        } else {
          setProjects(fallbackProjects);
        }
      } catch (err) {
        console.warn('Backend offline, loading fallback portfolio projects.');
        setProjects(fallbackProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-20 scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          My Safety & Tech <span className="text-primary text-glow">Projects</span>
        </h2>
        <p className="text-slate-500 mt-4 max-w-xl mx-auto text-sm sm:text-base">
          Applying electronics, microcontroller telemetry, and circuit integrations to build reliable, early-warning safety systems.
        </p>
        <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="relative w-12 h-12">
            <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full"></div>
            <div className="absolute top-0 left-0 w-full h-full border-4 border-t-primary rounded-full animate-spin"></div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-slate-200 dark:border-darkBg-border bg-slate-50 dark:bg-darkBg-card shadow-glass-light dark:shadow-glass-dark transition-all duration-300 flex flex-col h-full"
            >
              {/* Project Image */}
              <div className="h-48 sm:h-56 relative overflow-hidden bg-slate-800">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                  <div className="flex items-center space-x-1.5 bg-primary/95 text-slate-900 text-xs font-extrabold px-2.5 py-1 rounded-md">
                    {project.title.includes('IoT') ? <Cpu size={12} /> : <ShieldAlert size={12} />}
                    <span>{project.title.includes('IoT') ? 'HARDWARE' : 'SAFETY PROTOCOL'}</span>
                  </div>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
                  {project.title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex items-center space-x-4 border-t border-slate-200 dark:border-slate-800/50 pt-4">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors text-sm font-semibold"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                      <span>Codebase</span>
                    </a>
                  )}
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors text-sm font-semibold"
                    >
                      <ExternalLink size={16} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;
