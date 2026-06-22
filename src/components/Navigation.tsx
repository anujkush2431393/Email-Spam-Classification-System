import { Shield, Github } from "lucide-react";
import { motion } from "motion/react";

export function Navigation() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-white/5 backdrop-blur-md bg-black/20 flex items-center"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("home")}>
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 p-1.5">
              <Shield className="w-full h-full text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              SpamShield AI
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <button onClick={() => scrollTo("home")} className="hover:text-white transition-colors">Home</button>
            <button onClick={() => scrollTo("analyzer")} className="hover:text-white transition-colors">Single Email</button>
            <button onClick={() => scrollTo("batch")} className="hover:text-white transition-colors">Batch Processing</button>
            <button onClick={() => scrollTo("features")} className="hover:text-white transition-colors">Features</button>
            <button onClick={() => scrollTo("about")} className="hover:text-white transition-colors">About</button>
          </div>

          <div className="flex items-center">
            <a href="https://github.com/anujkush2431393" target="_blank" rel="noopener noreferrer" className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 flex items-center gap-2 transition-all text-sm font-medium text-slate-200">
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
