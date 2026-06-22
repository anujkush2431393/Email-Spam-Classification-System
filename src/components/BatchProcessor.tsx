import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, FileText, Download, Loader2, AlertCircle } from "lucide-react";
import type { BatchPredictionResult } from "../types";

export function BatchProcessor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<BatchPredictionResult[]>([]);
  const [stats, setStats] = useState({ total: 0, spam: 0, safe: 0 });
  const [error, setError] = useState<string | null>(null);

  const processFile = async (file: File) => {
    if (!file.name.endsWith('.mbox') && !file.name.endsWith('.txt')) {
      setError("Please upload a valid .mbox or .txt file.");
      return;
    }
    
    setIsLoading(true);
    setResults([]);
    setError(null);
    
    try {
      const text = await file.text();
      let emails = text.split(/^From /gm).filter(e => e.trim().length > 10).map(e => "From " + e);
      if (emails.length === 0) emails = [text];

      const cappedEmails = emails.slice(0, 10);
      
      const res = await fetch("/api/process-batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emails: cappedEmails }), 
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to process batch");

      const processedResults: BatchPredictionResult[] = data.results.map((r: any, idx: number) => ({
        ...r,
        emailText: cappedEmails[idx].substring(0, 100) + "..." 
      }));

      setResults(processedResults);
      setStats({
        total: processedResults.length,
        spam: processedResults.filter(r => r.prediction === "SPAM").length,
        safe: processedResults.filter(r => r.prediction === "HAM").length,
      });

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsHovering(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) processFile(e.target.files[0]);
  };

  const downloadCSV = () => {  
    if (results.length === 0) return;
    const header = "ID,Prediction,Confidence,Reason\n";
    const rows = results.map(r => `${r.id},${r.prediction},${r.confidence},"${r.reason.replace(/"/g, '""')}"`).join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'spamshield_results.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="batch" className="py-24 relative z-10 bg-black/20 border-y border-white/5 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">Batch Processing</h2>
          <p className="text-slate-400 text-lg">Upload your .mbox files to analyze hundreds of emails at once.</p>
          <div className="inline-flex mt-2 text-[10px] uppercase font-bold text-blue-400 tracking-widest bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
            Demo restricted to first 10 emails per file
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-8">
          <div className="space-y-6">
            <div 
              onDragOver={(e) => { e.preventDefault(); setIsHovering(true); }}
              onDragLeave={() => setIsHovering(false)}
              onDrop={onDrop}
              className={`relative border-2 border-dashed rounded-3xl p-12 text-center transition-all flex flex-col items-center justify-center min-h-[250px] ${
                isHovering ? "border-blue-400 bg-blue-400/5" : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
              }`}
            >
              <input type="file" accept=".mbox,.txt" onChange={onFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 pointer-events-none">
                {isLoading ? <Loader2 className="w-8 h-8 text-blue-400 animate-spin" /> : <Upload className="w-8 h-8 text-blue-400" />}
              </div>
              <h3 className="text-xl font-bold text-white mb-2 pointer-events-none tracking-tight">Drop MBOX file here</h3>
              <p className="text-slate-400 text-sm pointer-events-none">or click to browse from your computer</p>
            </div>

            {error && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-start gap-3 font-medium">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <AnimatePresence>
              {results.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-6 text-center shadow-lg">
                    <div className="text-3xl font-extrabold text-rose-400 mb-1">{stats.spam}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Spam</div>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-6 text-center shadow-lg">
                    <div className="text-3xl font-extrabold text-emerald-400 mb-1">{stats.safe}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Safe (Ham)</div>
                  </div>
                  <div className="col-span-2">
                    <button onClick={downloadCSV} className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold tracking-tight shadow-lg shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                      <Download className="w-5 h-5" />
                      Download CSV Report
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col backdrop-blur-sm min-h-[400px]">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
                <FileText className="w-5 h-5 text-blue-400" />
                Processing Results
              </h3>
            </div>
            
            <div className="flex-1 overflow-x-auto">
              {results.length === 0 && !isLoading ? (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-slate-500 p-8 text-center">
                  <FileText className="w-12 h-12 mb-4 opacity-20" />
                  <p className="font-medium text-sm">Upload a file to see classification results.</p>
                </div>
              ) : isLoading ? (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-blue-400 p-8 text-center gap-4">
                  <Loader2 className="w-12 h-12 animate-spin" />
                  <p className="font-bold text-sm tracking-widest uppercase">Processing batch...</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-[10px] uppercase font-bold tracking-widest text-slate-500 bg-black/20">
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">Preview</th>
                      <th className="px-6 py-4">Prediction</th>
                      <th className="px-6 py-4">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {results.map((r, i) => (
                      <motion.tr 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        transition={{ delay: i * 0.05 }}
                        key={r.id} 
                        className="hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="px-6 py-4 text-slate-500 font-mono text-sm font-medium">#{r.id}</td>
                        <td className="px-6 py-4 text-slate-300 text-sm max-w-[200px] truncate font-mono" title={r.emailText}>
                          {r.emailText}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest ${r.prediction === 'SPAM' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                            {r.prediction}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-mono text-white text-sm font-bold">{(r.confidence * 100).toFixed(1)}%</span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
