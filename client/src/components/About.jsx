import React from 'react';
import { FileDown, Calendar, MapPin, Briefcase, Award, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    { name: 'Gas Pipe Routing & Operations', level: 95 },
    { name: 'Preventative Valve & Filter Maintenance', level: 90 },
    { name: 'Manometer Calibration & Pressure Tests', level: 95 },
    { name: 'Industrial Safety Standards & SOPs', level: 90 },
    { name: 'Team Leadership & Supervisor Operations', level: 85 },
    { name: 'Digital Gas Telemetry & Basic Computers', level: 80 },
  ];

  const timeline = [
    {
      role: 'Gas Operations Supervisor',
      company: 'PS Green Energy',
      period: '2024 - Present (2 Years)',
      desc: 'Supervise daily station operations, oversee pipeline maintenance checkouts, enforce technical safety protocols, and direct localized repair teams.',
    },
    {
      role: 'CNG Station Operator',
      company: 'Shree Sai Engineering',
      period: '2022 - 2024',
      desc: 'Operated high-pressure gas compressors and automated dispensers, performed regular connection inspections, and kept precise safety logs.',
    },
    {
      role: 'Preventative Maintenance Operator',
      company: 'Sopan O&M',
      period: '2021 - 2022',
      desc: 'Conducted scheduled system checkouts of major shut-off valves, scrubbers, and line filter elements to prevent leaks and downtime.',
    },
    {
      role: 'Domestic PNG Agent',
      company: 'Aavantika Gas',
      period: '2020 - 2021',
      desc: 'Executed residential PNG connections, performed soap-bubble micro-leak testing, adjusted regulators to 21 mbar, and led safety orientations.',
    },
  ];

  const handleDownloadResume = () => {
    // Generate a beautiful, print-ready HTML resume view dynamically
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Vijay Malviya - Resume</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; padding: 40px; }
            h1 { color: #0b132b; margin-bottom: 5px; }
            h2 { color: #1c2541; border-bottom: 2px solid #00ffcc; padding-bottom: 5px; margin-top: 30px; }
            .info { color: #666; font-style: italic; margin-bottom: 20px; }
            .section { margin-bottom: 25px; }
            .item { margin-bottom: 15px; }
            .title { font-weight: bold; font-size: 1.1em; color: #111; }
            .company { color: #00ccaa; font-weight: 600; }
            .date { float: right; font-size: 0.9em; color: #777; }
            .skills { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
            .skill-tag { background: #f0f4f8; padding: 5px 12px; border-radius: 4px; font-size: 0.9em; border-left: 3px solid #00ffcc; }
            @media print {
              body { padding: 20px; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div style="text-align: center; margin-bottom: 30px;">
            <button onclick="window.print()" style="background: #0b132b; color: white; border: none; padding: 10px 20px; font-size: 1em; cursor: pointer; border-radius: 4px; margin-bottom: 15px; font-weight:bold;">🖨️ Print / Save to PDF</button>
          </div>
          <h1>VIJAY MALVIYA</h1>
          <div class="info">Gas Industry Professional & Operations Executive | Email: vijay.malviya@email.com | India</div>
          
          <h2>PROFESSIONAL PROFILE</h2>
          <div class="section">
            <p>Safety-oriented and technical Gas Industry professional with 4+ years of hands-on expertise spanning CNG station supervisor duties, high-pressure equipment operations, residential PNG line installations, soap-bubble leak verification, and IoT automation projects.</p>
          </div>

          <h2>WORK EXPERIENCE</h2>
          <div class="section">
            <div class="item">
              <span class="date">2024 - Present</span>
              <div class="title">Supervisor — <span class="company">PS Green Energy</span></div>
              <p>Direct field teams, monitor pipeline telemetry, verify flow safety pressure, and review equipment logs.</p>
            </div>
            <div class="item">
              <span class="date">2022 - 2024</span>
              <div class="title">Operator — <span class="company">Shree Sai Engineering</span></div>
              <p>Managed dispenser calibrations, operated high-volume CNG gas compressors, and logged mechanical readouts.</p>
            </div>
            <div class="item">
              <span class="date">2021 - 2022</span>
              <div class="title">Preventative Maintenance Operator — <span class="company">Sopan O&M</span></div>
              <p>Executed valve replacement maintenance and filter cleaning programs to avoid system downtime.</p>
            </div>
            <div class="item">
              <span class="date">2020 - 2021</span>
              <div class="title">PNG Agent — <span class="company">Aavantika Gas</span></div>
              <p>Installed domestic copper/GI routes, verified joint safety via soap bubble checks, and balanced regulator pressure limits.</p>
            </div>
          </div>

          <h2>CORE TECHNICAL SKILLS</h2>
          <div class="skills">
            <div class="skill-tag">High-pressure CNG Compressors</div>
            <div class="skill-tag">Domestic/Industrial PNG Connections</div>
            <div class="skill-tag">Soap-bubble Leak Checks</div>
            <div class="skill-tag">Manometer Pressure Balancing (21 mbar)</div>
            <div class="skill-tag">Emergency Shutdown SOPs</div>
            <div class="skill-tag">IoT Gas Leakage Alarm Systems</div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* SECTION: ABOUT */}
      <section id="about" className="scroll-mt-24 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            About <span className="text-primary text-glow">Me</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Professional Graphic / Avatar */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-2 border-primary/20 bg-slate-900 flex flex-col items-center justify-center p-6 shadow-glass-dark"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent"></div>
              {/* Profile Avatar Graphics */}
              <div className="w-32 h-32 rounded-full bg-slate-800 border-4 border-primary flex items-center justify-center text-4xl mb-4 shadow-glow">
                👨‍🔧
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Vijay Malviya</h3>
              <p className="text-sm text-primary mb-4 text-center">Gas Operations Supervisor</p>
              
              <div className="w-full grid grid-cols-2 gap-2 text-center text-xs text-slate-400 mt-2">
                <div className="bg-slate-800/50 p-2 rounded-md border border-slate-700/50">
                  <span className="block text-white font-bold">4+ Years</span>
                  Field Work
                </div>
                <div className="bg-slate-800/50 p-2 rounded-md border border-slate-700/50">
                  <span className="block text-white font-bold">100% Safe</span>
                  SOP Records
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Description & Resume Link */}
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">
              Ensuring Energy Flow With Safety & Precision
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              I am a certified field supervisor and operational operator dedicated to keeping gas networks and high-pressure compressor stations running safely. With a solid track record across supervision at PS Green Energy and field technicians roles at Aavantika Gas, my focus is bridging the gap between mechanical pressure safety and modern technical standards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                <MapPin className="text-primary" size={18} />
                <span>Available for Pan-India Roles</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-400">
                <CheckCircle className="text-primary" size={18} />
                <span>HSE Certified Procedures</span>
              </div>
            </div>

            <button
              onClick={handleDownloadResume}
              className="flex items-center space-x-2 px-6 py-3 rounded-full bg-slate-900 dark:bg-primary text-white dark:text-slate-900 font-bold transition-all duration-300 hover:shadow-glow transform hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <FileDown size={18} />
              <span>Download Full Resume</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION: SKILLS */}
      <section id="skills" className="scroll-mt-24 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Technical <span className="text-primary text-glow">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
                <span>{skill.name}</span>
                <span className="text-primary">{skill.level}%</span>
              </div>
              <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="h-full bg-gradient-to-r from-primary to-blue-400 rounded-full"
                ></motion.div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: EXPERIENCE TIMELINE */}
      <section id="experience" className="scroll-mt-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Work <span className="text-primary text-glow">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="relative border-l border-slate-300 dark:border-slate-800 max-w-3xl mx-auto pl-6 sm:pl-8 space-y-12">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 bg-slate-900 border-2 border-primary w-4 h-4 rounded-full group-hover:scale-125 transition-transform duration-200 shadow-glow"></div>
              
              <div className="p-6 rounded-2xl bg-slate-100 dark:bg-darkBg-card border border-slate-200 dark:border-darkBg-border transition-all duration-300 hover:border-primary/30 shadow-glass-light dark:shadow-glass-dark">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center">
                    <Briefcase size={16} className="text-primary mr-2" />
                    {item.role}
                  </h3>
                  <span className="text-sm font-semibold text-primary flex items-center mt-1 sm:mt-0">
                    <Calendar size={14} className="mr-1" />
                    {item.period}
                  </span>
                </div>
                
                <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4">
                  {item.company}
                </h4>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
