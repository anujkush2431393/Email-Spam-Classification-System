import { Github, Linkedin, Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="h-16 border-t border-white/5 bg-black/40 backdrop-blur-md flex items-center justify-between px-4 sm:px-8 text-[11px] font-medium text-slate-500 relative z-50">
      <div className="flex items-center gap-4">
        <span>&copy; {new Date().getFullYear()} SpamShield AI</span>
        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-700"></span>
        <span className="hidden sm:inline-block text-slate-400 hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
        <span className="hidden sm:inline-block text-slate-400 hover:text-white cursor-pointer transition-colors">Terms of Service</span>
      </div>
      <div className="flex items-center gap-1">
        Built with <span className="text-red-500 mx-1">❤️</span> using React & Node.js
      </div>
    </footer>
  );
}
