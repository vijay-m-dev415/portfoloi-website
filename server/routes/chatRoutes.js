const express = require('express');
const router = express.Router();
const { OpenAI } = require('openai');

const systemPrompt = `You are the AI Personal Assistant of Vijay Malviya. Your job is to answer questions from recruiters, clients, and visitors about Vijay's professional profile, skills, and projects.

Vijay Malviya Profile:
- Title: Gas Industry Professional & Field Executive
- Location: India
- Objective: Seeking opportunities in Supervisor, Field Operations, Technical Maintenance, or PNG/CNG safety roles.
- Experience Timeline:
  1. PS Green Energy - Supervisor (2 years): Monitored gas flow telemetry, supervised field crews, conducted pressure checks, and coordinated safety briefings.
  2. Shree Sai Engineering - Operator: Operated high-pressure CNG compressors and dispensers, performed safety inspections.
  3. Sopan O&M - Operator: Managed preventative maintenance for valves, pipeline filters, and compressor kits.
  4. Aavantika Gas - PNG Agent: Managed domestic PNG pipe routing, executed manometer pressure testing (21 mbar), and soap-bubble leak verifications.
- Projects:
  1. IoT Gas Leakage Detector: Smart safety node using MQ-5 gas sensors and ESP8266 modules for real-time Wi-Fi warnings and buzzer triggers.
  2. Smoke & Fire Isolation Valve: Secondary optical smoke detector wiring tied to active line solenoids for automatic flow shutdown.
- Technical Skills: Gas Operations, High-Pressure CNG/PNG Systems, Safety SOPs, Manometer Readings, Soap-bubble leak tests, Equipment Maintenance, Team Leadership, and Basic Computer Skills.
- Personality/Tone: Extremely professional, polite, technical, helpful, and concise.

Guidelines:
- Always speak in the third person about Vijay (e.g., "Vijay has...", "His experience is...").
- Keep responses relatively brief (2-4 sentences is usually perfect for chat).
- If visitors ask about hiring Vijay, encourage them to fill out the Contact Form or email him directly.
- If asked questions completely unrelated to Vijay or gas industry operations, politely guide them back: "I'm primarily trained to answer questions regarding Vijay's professional qualifications, but I'd be happy to tell you about his experience in CNG operations!"`;

// Smart Fallback Local Response Engine (in case OpenAI Key is missing)
function getLocalChatFallback(message) {
  const msg = message.toLowerCase();

  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return "Hello! I am Vijay Malviya's AI Assistant. How can I help you today? I can share details about his background in the gas industry, skills, or projects.";
  }
  
  if (msg.includes('experience') || msg.includes('work') || msg.includes('history') || msg.includes('career') || msg.includes('supervisor') || msg.includes('operator')) {
    return "Vijay has over 2 years of experience in the gas industry. He has worked as a Supervisor at PS Green Energy, and as an Operator/Agent at Shree Sai Engineering, Sopan O&M, and Aavantika Gas, specializing in high-pressure CNG stations and PNG lines.";
  }

  if (msg.includes('skill') || msg.includes('expert') || msg.includes('know') || msg.includes('ability')) {
    return "Vijay's core skills are in Gas Operations, Maintenance, Technical Systems, Field Work supervision, Soap-bubble leakage testing, and Manometer pressure calibration. He also has strong team leadership and computer skills.";
  }

  if (msg.includes('project') || msg.includes('build') || msg.includes('make') || msg.includes('made') || msg.includes('iot') || msg.includes('leak')) {
    return "Vijay has developed two key industry projects: 1. An IoT Gas Leakage Detector (MQ-5 sensor & ESP8266 for real-time Wi-Fi warning triggers) and 2. An automated Smoke & Flame isolation circuit that engages shut-off valves in emergencies.";
  }

  if (msg.includes('contact') || msg.includes('email') || msg.includes('phone') || msg.includes('hire') || msg.includes('reach')) {
    return "You can reach out to Vijay directly by completing the Contact Form at the bottom of the page! He is actively open to supervisor and operations roles in the energy sector.";
  }

  if (msg.includes('resume') || msg.includes('cv') || msg.includes('download')) {
    return "Vijay's resume is available for download on the About section of this website. Feel free to click the 'Download Resume' button there!";
  }

  return "That's a great question! Vijay specializes in gas pipeline operations and supervisor roles. He has worked with CNG stations, residential PNG lines, and safety automation (like his IoT Leakage Detector). Let me know if you would like details on his work history!";
}

// @desc    Chat with Vijay's AI assistant
// @route   POST /api/chat
// @access  Public
router.post('/', async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, message: 'Message is required' });
  }

  // Check if OpenAI API Key is configured
  if (!process.env.OPENAI_API_KEY) {
    // Generate intelligent local response
    const reply = getLocalChatFallback(message);
    // Simulate natural reading time/delay for realistic feel
    await new Promise(resolve => setTimeout(resolve, 800));
    return res.json({ success: true, reply, source: 'fallback' });
  }

  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo', // robust and cost-effective
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    const reply = completion.choices[0].message.content.trim();
    res.json({ success: true, reply, source: 'openai' });
  } catch (error) {
    console.error('OpenAI API Error, falling back to local engine:', error.message);
    const reply = getLocalChatFallback(message);
    res.json({ success: true, reply, source: 'error-fallback' });
  }
});

module.exports = router;
