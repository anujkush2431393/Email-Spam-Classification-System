import { motion } from "motion/react";

const stats = [
  { label: "Accuracy", value: "99%", suffix: "+" },
  { label: "Emails Processed", value: "10k", suffix: "+" },
  { label: "Detection", value: "Real-Time", suffix: "" },
  { label: "Processing", value: "Lightning Fast", suffix: "" },
];

export function Statistics() {
  return (
    <div className="py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm flex flex-col items-start"
            >
              <div className="text-3xl font-bold text-white mb-1">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
