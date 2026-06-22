import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Statistics } from "./components/Statistics";
import { Features } from "./components/Features";
import { Workflow } from "./components/Workflow";
import { Analyzer } from "./components/Analyzer";
import { BatchProcessor } from "./components/BatchProcessor";
import { About } from "./components/About";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#02040a] text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden flex flex-col relative">
      {/* Background Ambient Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px]"></div>
      </div>

      <Navigation />
      
      <main className="flex-1 flex flex-col pt-16">
        <Hero />
        <Statistics />
        <Features />
        <Workflow />
        <Analyzer />
        <BatchProcessor />
        <About />
      </main>

      <Footer />
    </div>
  );
}
