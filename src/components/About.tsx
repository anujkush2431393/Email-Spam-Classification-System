import React from 'react';
import { motion } from 'motion/react';
import { Code2, Server, Database, BrainCircuit, Layout, Palette, Blocks } from 'lucide-react';

const techStack = [
  { name: 'Python', role: 'Core Logic (Simulated)', icon: Code2 },
  { name: 'Flask / Express', role: 'Backend API', icon: Server },
  { name: 'Scikit-learn', role: 'Machine Learning', icon: BrainCircuit },
  { name: 'Pandas', role: 'Data Processing', icon: Database },
  { name: 'HTML5', role: 'Structure', icon: Layout },
  { name: 'CSS3 / Tailwind', role: 'Styling', icon: Palette },
  { name: 'Vanilla JS / React', role: 'Interactivity', icon: Blocks },
];

export function About() {
  return (
    <section id="about" className="py-16">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl md:text-5xl font-display font-bold">Powered By</h2>
        <p className="text-slate-400">Built using a robust and modern technology stack.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
        {techStack.map((tech, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-colors shadow-lg"
          >
            <div className="text-blue-400">
              <tech.icon className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-bold text-white">{tech.name}</div>
              <div className="text-xs text-slate-400">{tech.role}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
