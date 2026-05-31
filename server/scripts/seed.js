require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Project = require('../models/Project');
const Blog = require('../models/Blog');

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    console.log('MongoDB Connected for Seeding...');

    // Clear existing data
    await User.deleteMany();
    await Project.deleteMany();
    await Blog.deleteMany();
    console.log('Cleared existing data.');

    // Seed Admin User
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'adminpassword123';
    
    const adminUser = new User({
      username: adminUsername,
      password: adminPassword,
    });
    await adminUser.save();
    console.log(`Admin user created: username="${adminUsername}", password="${adminPassword}" (hashed)`);

    // Seed Projects
    const defaultProjects = [
      {
        title: '🔥 IoT Gas Leakage Detector',
        description: 'An automated safety system built with MQ-5 gas sensors and ESP8266 microcontrollers. Triggers high-pitch buzzers, flashes indicator LEDs, and broadcasts real-time telemetry/SMS alerts over Wi-Fi when hydrocarbon gases (LPG/CNG) exceed safe PPM thresholds.',
        techStack: ['IoT', 'Arduino C++', 'ESP8266', 'MQ-5 Sensor', 'Blynk API'],
        githubLink: 'https://github.com/vijaymalviya/gas-leakage-detector',
        liveLink: '',
        imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
      },
      {
        title: '🚨 Industrial Smoke & Fire Alarm',
        description: 'Designed a fail-safe smoke detection circuit featuring secondary flame-sensors. Integrates with pneumatic shut-off valve relays to instantly isolate fuel pipes or domestic PNG supply line feeds the moment combustion hazards are verified.',
        techStack: ['Circuit Design', 'Flame Sensor', 'Relay Switching', 'Industrial Safety'],
        githubLink: 'https://github.com/vijaymalviya/smoke-detector',
        liveLink: '',
        imageUrl: 'https://images.unsplash.com/photo-1598153346810-860daa814c4b?auto=format&fit=crop&w=600&q=80',
      },
    ];

    await Project.insertMany(defaultProjects);
    console.log('Default projects seeded!');

    // Seed Blogs
    const defaultBlogs = [
      {
        title: 'The Future of CNG Systems and Field Safety Automation',
        summary: 'Explore how IoT devices and real-time telemetry are transforming high-pressure CNG stations by adding early automated shutdown systems.',
        content: `### Introduction to Modern Gas Stations

High-pressure Compressed Natural Gas (CNG) installations require strict adherence to safety standards. Historically, safety checks have been manual. However, the integration of IoT (Internet of Things) devices and real-time pressure transducers is changing the landscape entirely.

### Core Automated Safeguards
1. **Pneumatic ESD (Emergency Shut Down) Valves**: Controlled automatically by electric solenoids that sense drop in network pressures.
2. **Wi-Fi Telemetry Controllers**: Continuously stream ambient gas concentrations to localized monitoring dashboards.
3. **Multi-stage Relief Valves**: Safely dissipate over-pressure before pipe rupture thresholds are reached.

### Field Implementation Experiences
During my supervision work at **PS Green Energy**, we saw firsthand how automated alarms reduce response times from minutes to milliseconds, preventing catastrophic gas discharges and safeguarding field staff.`,
        tags: ['CNG', 'IoT', 'Safety', 'Engineering'],
        readTime: '4 min read',
        coverImage: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=600&q=80',
      },
      {
        title: 'Field Safety Protocols: Connecting Domestic PNG Lines Responsibly',
        summary: 'A field guide on residential Piped Natural Gas installations, emphasizing leak testing and technical regulator balancing.',
        content: `### Crafting Safe Residential PNG Systems

Piped Natural Gas (PNG) installations in domestic settings bring gas straight to home kitchens. While extremely convenient compared to cylinders, residential pipe routes require meticulous leak checks and balancing.

### Crucial Steps in PNG Commissioning

* **Visual Joint Assessment**: Ensuring threaded joints are wrapped properly with PTFE tape or high-temperature anaerobic sealant.
* **Soap-Bubble Testing**: Pressurizing lines and brushing joint unions with foaming soap mixtures to spot structural micro-leaks.
* **U-Tube Manometer Calibration**: Verifying that secondary gas regulators deliver precisely **21 millibars (mbar)** of working pressure directly to standard burner cooktops.

### Maintaining Customer Safety Habits
Field technicians must explain emergency actions to households (such as identifying the main yellow shut-off handle and the importance of venting the room rather than turning on light switches during a leak).`,
        tags: ['PNG', 'Field Operations', 'SOP', 'Safety'],
        readTime: '3 min read',
        coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
      },
    ];

    await Blog.insertMany(defaultBlogs);
    console.log('Default blogs seeded!');

    console.log('Seeding Completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
