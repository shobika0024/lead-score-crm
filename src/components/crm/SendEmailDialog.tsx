import { useState } from "react";
import { X, Send, Mail, CheckCircle, MousePointer2, Eye, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Lead } from "@/data/mockLeads";

interface SendEmailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead;
  onUpdateLead: (leadId: string, updates: Partial<Lead>) => void;
}

export function SendEmailDialog({ isOpen, onClose, lead, onUpdateLead }: SendEmailDialogProps) {
  const [step, setStep] = useState<"compose" | "simulating" | "success">("compose");
  const [subject, setSubject] = useState("Re: Quick question about your project");
  const [message, setMessage] = useState(`Hi ${lead.name.split(" ")[0]},\n\nI noticed you were looking at our platform earlier today. Would you like to schedule a quick 10-minute demo to see how we can help with ${lead.company}'s workflow?\n\nBest regards,\nSales Team`);

  const [floatingPoints, setFloatingPoints] = useState<{ id: number; value: number; x: number; y: number } | null>(null);

  if (!isOpen) return null;

  const handleSend = () => {
    // Stage 1: Send (+1 point)
    const newInteraction = {
      id: Math.random().toString(36).substr(2, 9),
      type: "sent" as const,
      subject: subject,
      date: new Date().toISOString().split("T")[0],
      points: 1,
    };

    onUpdateLead(lead.id, {
      score: lead.score + 1,
      lastActivity: new Date().toISOString().split("T")[0],
      interactions: [newInteraction, ...lead.interactions],
    });

    setStep("simulating");
  };

  const simulateAction = (e: React.MouseEvent, type: "opened" | "clicked") => {
    const points = type === "opened" ? 5 : 10;
    
    // Create floating point animation at click position
    setFloatingPoints({
      id: Date.now(),
      value: points,
      x: e.clientX,
      y: e.clientY
    });

    const newInteraction = {
      id: Math.random().toString(36).substr(2, 9),
      type: type,
      subject: subject,
      date: new Date().toISOString().split("T")[0],
      points: points,
    };

    onUpdateLead(lead.id, {
      score: lead.score + points,
      lastActivity: new Date().toISOString().split("T")[0],
      interactions: [newInteraction, ...lead.interactions],
    });

    setTimeout(() => setFloatingPoints(null), 1000);
    if (type === "clicked") setTimeout(() => setStep("success"), 600);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />

      {/* Floating Points Animation */}
      {floatingPoints && (
        <div 
          className="fixed z-[110] pointer-events-none font-black text-3xl text-emerald-400 animate-float-up-fade"
          style={{ left: floatingPoints.x, top: floatingPoints.y }}
        >
          +{floatingPoints.value}
        </div>
      )}

      <div className="relative w-full max-w-xl bg-slate-900 border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="px-8 pt-8 pb-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
              <Mail className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-black text-white">Send Email</h2>
              <p className="text-xs text-slate-400">To: {lead.name} ({lead.email})</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-white/5 text-slate-500 hover:text-white transition-all">
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === "compose" && (
          <div className="px-8 py-8 space-y-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-800/30 border border-white/5 rounded-2xl py-3 px-5 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all font-medium"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Message</label>
                <textarea
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-800/30 border border-white/5 rounded-2xl py-4 px-5 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all resize-none font-medium leading-relaxed"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                Score Impact: +1 Point
              </div>
              <button
                onClick={handleSend}
                className="flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-700 text-sm font-black text-white shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-0.5 transition-all"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </div>
          </div>
        )}

        {step === "simulating" && (
          <div className="px-8 py-12 text-center space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-heading font-black text-white">Email Sent!</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto">The email has been delivered. Now, let's simulate the lead's engagement to see the scoring in action.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={(e) => simulateAction(e, "opened")}
                className="group relative p-6 rounded-[2rem] border border-white/5 bg-slate-800/30 hover:bg-slate-800/50 hover:border-indigo-500/30 transition-all text-center space-y-3 active:scale-95"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Eye className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-widest">Simulate Open</p>
                  <p className="text-[10px] text-emerald-400 font-bold mt-1">+5 Points</p>
                </div>
              </button>

              <button
                onClick={(e) => simulateAction(e, "clicked")}
                className="group relative p-6 rounded-[2rem] border border-white/5 bg-slate-800/30 hover:bg-slate-800/50 hover:border-rose-500/30 transition-all text-center space-y-3 active:scale-95"
              >
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <MousePointer2 className="w-5 h-5 text-rose-400" />
                </div>
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-widest">Simulate Click</p>
                  <p className="text-[10px] text-emerald-400 font-bold mt-1">+10 Points</p>
                </div>
              </button>
            </div>

            <button
              onClick={onClose}
              className="text-xs font-bold text-slate-500 hover:text-white transition-all underline underline-offset-4"
            >
              Skip Simulation & Return
            </button>
          </div>
        )}

        {step === "success" && (
          <div className="px-8 py-16 text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mx-auto mb-4 relative">
               <Sparkles className="w-10 h-10 text-indigo-400" />
               <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-[10px] font-black px-2 py-1 rounded-lg shadow-lg">HOT LEAD!</div>
            </div>
            <h3 className="text-3xl font-heading font-black text-white">Full Engagement!</h3>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">Lead successfully opened and clicked your email. Total score has been updated to reflect high interest.</p>
            <button
              onClick={onClose}
              className="px-10 py-3.5 rounded-2xl bg-white text-slate-900 text-sm font-black hover:bg-slate-200 transition-all"
            >
              View Updated Scoring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
