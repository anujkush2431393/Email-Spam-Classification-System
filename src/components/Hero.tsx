import React from 'react';
import { motion } from 'motion/react';
import { Mail, Search, ShieldCheck } from 'lucide-react';

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="pt-32 pb-16 min-h-[80vh] flex flex-col justify-center">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-xs font-semibold text-blue-400">
            V2.0 NOW POWERED BY LLM
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white mb-4">
            AI Powered <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              Spam Email
            </span><br/>
            Classifier
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-xl font-light mb-8">
            Detect malicious intent and spam emails instantly using advanced Machine Learning algorithms.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => scrollTo('analyzer')}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold shadow-lg shadow-blue-600/30 transition-all"
            >
              Analyze Email
            </button>
            <button 
              onClick={() => scrollTo('features')}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-bold transition-all"
            >
              Learn More
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[500px] hidden lg:block"
        >
          {/* Animated Illustration Elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-72 h-72 rounded-[2rem] bg-slate-900/60 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-center z-10 animate-[bounce_6s_ease-in-out_infinite]">
              <ShieldCheck className="w-32 h-32 text-blue-500 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            </div>
            
            <motion.div 
              animate={{ y: [-20, 20, -20], x: [-10, 10, -10], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-10 left-10 w-48 p-4 glass-panel border-white/10 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="w-20 h-2 bg-slate-700 rounded mb-2"></div>
                <div className="w-12 h-2 bg-slate-800 rounded"></div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [20, -20, 20], x: [10, -10, 10], rotate: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 right-0 w-56 p-4 glass-panel border-white/10 flex items-center gap-4 z-20"
            >
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="w-24 h-2 bg-slate-700 rounded mb-2"></div>
                <div className="text-xs text-green-400 font-medium">99.9% Safe</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
