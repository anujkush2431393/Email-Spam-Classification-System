import { UploadCloud, Cpu, Layers, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  { icon: <UploadCloud className="w-6 h-6" />, title: "Upload Email", desc: "Paste single text or upload MBOX" },
  { icon: <Cpu className="w-6 h-6" />, title: "AI Analysis", desc: "Data is parsed and standardized" },
  { icon: <Layers className="w-6 h-6" />, title: "ML Prediction", desc: "Advanced model evaluates content" },
  { icon: <CheckCircle2 className="w-6 h-6" />, title: "Get Results", desc: "View detailed confidence metrics" },
];

export function Workflow() {
  return (
    <div className="py-24 relative z-10 bg-black/20 border-y border-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl font-extrabold text-center text-white mb-16 tracking-tight">How It Works</h3>
        
        <div className="relative">
          <div className="hidden md:block absolute top-8 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          
          <div className="grid md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.2)] bg-black/40">
                  {step.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">{step.title}</h4>
                  <p className="text-sm text-slate-400">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
