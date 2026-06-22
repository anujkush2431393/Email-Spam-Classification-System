import { ShieldAlert, ShieldCheck, Activity, FileJson, Download, Lock } from "lucide-react";
import { motion } from "motion/react";

const features = [
  { icon: <ShieldAlert className="w-6 h-6 text-blue-400" />, title: "Spam Detection", desc: "Instantly identify malicious and unwanted spam emails with high accuracy." },
  { icon: <ShieldCheck className="w-6 h-6 text-blue-400" />, title: "Safe Email Identification", desc: "Ensure your legitimate emails (HAM) are never misclassified." },
  { icon: <Activity className="w-6 h-6 text-blue-400" />, title: "Confidence Score", desc: "Get detailed confidence metrics for every classification." },
  { icon: <FileJson className="w-6 h-6 text-blue-400" />, title: "MBOX Processing", desc: "Batch process large .mbox format files from Gmail and other clients." },
  { icon: <Download className="w-6 h-6 text-blue-400" />, title: "CSV Export", desc: "Download all classification results in a clean CSV format for reporting." },
  { icon: <Lock className="w-6 h-6 text-blue-400" />, title: "Secure Analysis", desc: "Your emails are processed momentarily and never stored persistently." }
];

export function Features() {
  return (
    <div id="features" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
            Core Capabilities
          </div>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">Powerful Features Built For Security</h3>
          <p className="text-slate-400 text-lg leading-relaxed">
            Our platform offers a comprehensive suite of tools designed to filter out the noise and protect your inbox efficiently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/5 border border-white/5 rounded-2xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-white/10 transition-all shadow-lg hover:shadow-xl hover:shadow-blue-900/10"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6">
                  {f.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3 tracking-tight">{f.title}</h4>
                <p className="text-slate-400 leading-relaxed text-sm">
                  {f.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
