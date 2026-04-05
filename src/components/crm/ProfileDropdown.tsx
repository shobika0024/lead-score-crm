import React, { useState } from "react";
import { User, Settings, LogOut, ChevronDown, Award, Target, Activity, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface ProfileDropdownProps {
  onNavigate?: (view: string) => void;
}

export function ProfileDropdown({ onNavigate }: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-3 px-4 py-2.5 rounded-2xl transition-all duration-300 border",
          isOpen ? "bg-indigo-500/10 border-indigo-500/20 text-white" : "bg-white/5 border-white/5 text-slate-300 hover:text-white"
        )}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-[10px] font-black text-white shadow-lg border border-white/10 ring-2 ring-indigo-500/20">
          SH
        </div>
        <ChevronDown className={cn("w-3.5 h-3.5 transition-all duration-500", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-3 w-72 bg-[#0a1128]/95 border border-white/10 rounded-[2.5rem] shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-300 origin-top-right backdrop-blur-2xl">
            {/* User Info */}
            <div className="px-8 py-7 bg-white/[0.03] border-b border-white/5 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-black text-white mx-auto mb-4 border border-white/10 shadow-glow-accent">
                SH
              </div>
              <h3 className="text-sm font-black text-white uppercase tracking-widest leading-none mb-1">Shobika H.</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Senior Sales Director</p>
            </div>

            {/* Performance Snapshot */}
            <div className="grid grid-cols-2 divide-x divide-white/5 border-b border-white/5">
              <div className="p-4 text-center">
                <p className="text-[11px] font-black text-indigo-400 mb-1">12.5k</p>
                <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Revenue</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-[11px] font-black text-emerald-400 mb-1">85%</p>
                <p className="text-[8px] text-slate-500 font-bold uppercase tracking-widest">Win Rate</p>
              </div>
            </div>

            {/* Menu Options */}
            <div className="p-3 space-y-1">
              <ProfileItem
                icon={<User className="w-4 h-4" />}
                label="View Performance"
                onClick={() => {
                  onNavigate?.("analytics");
                  setIsOpen(false);
                }}
              />
              <ProfileItem
                icon={<Share2 className="w-4 h-4" />}
                label="Social Connectors"
                onClick={() => {
                  navigate("/settings?tab=connectors");
                  setIsOpen(false);
                }}
              />
              <ProfileItem
                icon={<Settings className="w-4 h-4" />}
                label="System Config"
                onClick={() => {
                  navigate("/settings");
                  setIsOpen(false);
                }}
              />
            </div>

            {/* Footer */}
            <div className="px-8 py-5 border-t border-white/5 bg-white/[0.01] text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-glow-accent" />
                <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.3em]">System Secure</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ProfileItem({ icon, label, onClick, isDanger }: { icon: React.ReactNode, label: string, onClick: () => void, isDanger?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-4 px-6 py-4 rounded-[1.5rem] transition-all duration-300",
        isDanger ? "hover:bg-rose-500/10 text-slate-400 hover:text-rose-400" : "hover:bg-white/5 text-slate-400 hover:text-white"
      )}
    >
      <span className="shrink-0 group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-[11px] font-black uppercase tracking-widest flex-1 text-left">{label}</span>
      <ChevronDown className="w-3 h-3 -rotate-90 opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  );
}
