import React, { useState } from "react";
import { Bell, UserCircle, Rocket, Flame, Mail, Award, X, Trash2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_NOTIFICATIONS, type Notification } from "@/data/notificationData";

export function NotificationBell() {
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const clearAll = () => setNotifications([]);

  const notificationIcons: Record<Notification["type"], React.ReactNode> = {
    lead_added: <UserCircle className="w-4 h-4 text-blue-400" />,
    email_opened: <Mail className="w-4 h-4 text-emerald-400" />,
    high_score: <Award className="w-4 h-4 text-amber-500" />,
    reminder: <Flame className="w-4 h-4 text-rose-500" />,
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative p-2.5 rounded-2xl transition-all duration-300 border",
          isOpen ? "bg-indigo-500/10 border-indigo-500/20 text-white" : "bg-white/5 border-white/5 text-slate-400 hover:text-white"
        )}
      >
        <Bell className={cn("w-5 h-5 transition-transform duration-500", isOpen && "rotate-12")} />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-rose-500 border-[2px] border-slate-950 animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-3 w-80 h-[500px] flex flex-col bg-[#0a1128]/95 border border-white/10 rounded-[2.5rem] shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-300 origin-top-right backdrop-blur-2xl">
            {/* Header */}
            <div className="px-7 py-6 border-b border-white/5 flex items-center justify-between shrink-0 bg-white/[0.02]">
              <div>
                 <h3 className="text-[11px] font-black text-white tracking-[0.2em] uppercase leading-none">Center Hub</h3>
                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">{unreadCount} Active Signals</p>
              </div>
              {notifications.length > 0 && (
                <button 
                  onClick={clearAll}
                  className="p-2 rounded-xl hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 transition-all border border-transparent hover:border-rose-500/20"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1">
              {notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-12 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-5 border border-white/5">
                    <CheckCircle2 className="w-7 h-7 text-slate-600" />
                  </div>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">System clear.<br/>No pending signals detected.</p>
                </div>
              ) : (
                <>
                  {notifications.map((n, i) => (
                    <div 
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className={cn(
                        "group p-4 rounded-3xl transition-all duration-300 cursor-pointer border flex items-start gap-4",
                        n.isRead ? "bg-transparent border-transparent opacity-40 hover:opacity-100" : "bg-white/[0.03] border-white/5 hover:bg-white/[0.05] hover:border-white/10 shadow-sm"
                      )}
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <div className={cn(
                        "p-3 rounded-2xl border flex items-center justify-center shrink-0 transition-all duration-500 group-hover:rotate-12",
                        !n.isRead ? "bg-indigo-500/10 border-indigo-500/20 shadow-glow-accent" : "bg-white/5 border-transparent"
                      )}>
                        {notificationIcons[n.type]}
                      </div>
                      <div className="flex-1 min-w-0 py-0.5">
                         <p className={cn(
                           "text-[12px] leading-relaxed transition-colors",
                           !n.isRead ? "text-slate-100 font-bold" : "text-slate-500 font-medium"
                         )}>
                            {n.message}
                         </p>
                         <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest mt-2 flex items-center gap-2">
                           <span className="w-1 h-1 rounded-full bg-slate-700" />
                           {n.time}
                         </p>
                      </div>
                      {!n.isRead && (
                         <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shadow-[0_0_8px_rgba(79,70,229,0.8)]" />
                      )}
                    </div>
                  ))}
                </>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="px-7 pb-7 pt-4 border-t border-white/5 bg-white/[0.02] shrink-0">
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                >
                  Close Command Hub
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
