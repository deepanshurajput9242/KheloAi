import React, { useState, useEffect } from "react";
import { useClerk, useUser, useAuth } from "@clerk/clerk-react";
import {
  Hash, LayoutDashboard, SquarePen, Image, Eraser, Scissors,
  FileText, Users, LogOut, ChevronRight, ChevronDown,
  Instagram, Linkedin, Youtube, Zap, Video, UserPlus,
  Lightbulb, CalendarDays, RefreshCw, Mail, Mic, MessageSquare, Crop
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const SidebarSection = ({ label, color, children, pathPrefixes = [] }) => {
  const location = useLocation();
  const isChildActive = pathPrefixes.some(prefix => location.pathname.startsWith(prefix));
  const [open, setOpen] = useState(isChildActive);

  // Automatically expand section if user navigates to a child link
  useEffect(() => {
    if (isChildActive) {
      setOpen(true);
    }
  }, [isChildActive]);

  return (
    <div className="mb-1">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className={`w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest transition-opacity ${color} hover:opacity-80 cursor-pointer select-none`}
      >
        <span>{label}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ease-in-out ${open ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-in-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-0.5 pb-0.5 flex flex-col gap-0.5">{children}</div>
        </div>
      </div>
    </div>
  );
};

const NavItem = ({ to, label, Icon, setSidebar, exact = false }) => (
  <NavLink
    to={to}
    end={exact}
    onClick={() => setSidebar(false)}
    className={({ isActive }) =>
      `px-3 py-2 flex items-center justify-between rounded-xl text-xs font-semibold border transition-colors duration-150 ${
        isActive
          ? "bg-[#e8602e]/15 text-[#ff8c5a] border-[#e8602e]/30 shadow-sm shadow-[#e8602e]/10"
          : "text-slate-400 hover:text-slate-200 hover:bg-white/5 border-transparent"
      }`
    }
  >
    {({ isActive }) => (
      <>
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon className={`w-3.5 h-3.5 shrink-0 transition-colors duration-150 ${isActive ? "text-[#e8602e]" : "text-slate-500"}`} />
          <span className="truncate">{label}</span>
        </div>
        <ChevronRight className={`w-3 h-3 text-[#e8602e] shrink-0 transition-opacity duration-150 ${isActive ? "opacity-100" : "opacity-0"}`} />
      </>
    )}
  </NavLink>
);

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { has } = useAuth();
  const { signOut, openUserProfile } = useClerk();

  // Use Clerk Billing's has({ plan }) — this correctly reads the active Stripe subscription
  const isPremium = has && has({ plan: "premium" });

  return (
    <aside className={`w-full sm:w-64 shrink-0 bg-[#0c0c10] border-r border-white/10 flex flex-col justify-between max-sm:absolute max-sm:top-0 max-sm:bottom-0 max-sm:left-0 z-40 ${sidebar ? "max-sm:translate-x-0" : "max-sm:-translate-x-full"} max-sm:transition-transform max-sm:duration-300 max-sm:ease-in-out`}>

      {/* Scrollable nav area */}
      <div className="flex-1 overflow-y-auto py-4 px-3">
        {/* User Card */}
        <div className="flex flex-col items-center mb-4 p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
          <div className="relative">
            <img src={user.imageUrl} alt="avatar" className="w-10 h-10 rounded-full object-cover border-2 border-[#e8602e]" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#0c0c10] rounded-full" />
          </div>
          <p className="mt-2 text-xs font-bold text-white truncate max-w-full">{user?.fullName}</p>
          <p className="text-[10px] text-slate-400 mt-0.5">
            {isPremium ? (
              <span className="text-[#00f2fe]">Premium Tier</span>
            ) : (
              <span>Free Tier</span>
            )}
          </p>
        </div>

        {/* Dashboard & Community */}
        <NavItem to="/ai" label="Dashboard" Icon={LayoutDashboard} setSidebar={setSidebar} exact />
        <NavItem to="/ai/community" label="Community" Icon={Users} setSidebar={setSidebar} />

        <div className="mt-3 space-y-1.5">
          {/* Instagram */}
          <SidebarSection label="Instagram" color="text-pink-400" pathPrefixes={["/ai/instagram"]}>
            <NavItem to="/ai/instagram/caption"   label="Caption Generator"  Icon={Instagram}    setSidebar={setSidebar} />
            <NavItem to="/ai/instagram/hashtags"  label="Hashtag Pack"       Icon={Hash}         setSidebar={setSidebar} />
            <NavItem to="/ai/instagram/reel"      label="Reel Script"        Icon={Video}        setSidebar={setSidebar} />
          </SidebarSection>

          {/* LinkedIn */}
          <SidebarSection label="LinkedIn" color="text-blue-400" pathPrefixes={["/ai/linkedin"]}>
            <NavItem to="/ai/linkedin/post"       label="Post Writer"        Icon={Linkedin}     setSidebar={setSidebar} />
            <NavItem to="/ai/linkedin/connection" label="Connection Message" Icon={UserPlus}     setSidebar={setSidebar} />
          </SidebarSection>

          {/* YouTube */}
          <SidebarSection label="YouTube" color="text-red-400" pathPrefixes={["/ai/youtube"]}>
            <NavItem to="/ai/youtube/script"      label="Video Script"       Icon={Youtube}      setSidebar={setSidebar} />
            <NavItem to="/ai/youtube/ideas"       label="Video Ideas"        Icon={Lightbulb}    setSidebar={setSidebar} />
          </SidebarSection>

          {/* X */}
          <SidebarSection label="X (formerly Twitter)" color="text-slate-300" pathPrefixes={["/ai/x"]}>
            <NavItem to="/ai/x/thread"            label="Thread Generator"   Icon={Zap}          setSidebar={setSidebar} />
          </SidebarSection>

          {/* Creator Tools */}
          <SidebarSection label="Creator Tools" color="text-[#ff8c5a]" pathPrefixes={["/ai/creator/calendar", "/ai/creator/repurpose"]}>
            <NavItem to="/ai/creator/calendar"    label="Content Calendar"   Icon={CalendarDays} setSidebar={setSidebar} />
            <NavItem to="/ai/creator/repurpose"   label="Repurpose Content"  Icon={RefreshCw}    setSidebar={setSidebar} />
          </SidebarSection>

          {/* Original AI Tools */}
          <SidebarSection label="AI Writing" color="text-blue-300" pathPrefixes={["/ai/write-article", "/ai/blog-titles"]}>
            <NavItem to="/ai/write-article"       label="Write Article"      Icon={SquarePen}    setSidebar={setSidebar} />
            <NavItem to="/ai/blog-titles"         label="Blog Titles"        Icon={Hash}         setSidebar={setSidebar} />
          </SidebarSection>

          {/* Image Tools */}
          <SidebarSection label="Image Tools" color="text-emerald-400" pathPrefixes={["/ai/generate-images", "/ai/remove-background", "/ai/remove-object", "/ai/creator/thumbnail"]}>
            <NavItem to="/ai/generate-images"     label="Generate Image"     Icon={Image}        setSidebar={setSidebar} />
            <NavItem to="/ai/creator/thumbnail"   label="Thumbnail Gen"      Icon={Crop}         setSidebar={setSidebar} />
            <NavItem to="/ai/remove-background"   label="Remove Background"  Icon={Eraser}       setSidebar={setSidebar} />
            <NavItem to="/ai/remove-object"       label="Remove Object"      Icon={Scissors}     setSidebar={setSidebar} />
          </SidebarSection>

          {/* Other */}
          <SidebarSection label="Dev Creator Tools" color="text-slate-400" pathPrefixes={["/ai/review-resume", "/ai/creator/code-to-post"]}>
            <NavItem to="/ai/creator/code-to-post" label="Code-to-Post"       Icon={FileText}     setSidebar={setSidebar} />
            <NavItem to="/ai/review-resume"       label="Review Resume"      Icon={FileText}     setSidebar={setSidebar} />
          </SidebarSection>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full p-3 border-t border-white/10 flex items-center justify-between bg-[#08080a] shrink-0">
        <button onClick={openUserProfile} className="flex gap-2 items-center cursor-pointer hover:opacity-80 transition min-w-0">
          <img src={user.imageUrl} className="w-7 h-7 rounded-full object-cover shrink-0" alt="User" />
          <div className="min-w-0 text-left">
            <p className="text-xs font-bold text-white truncate">{user.fullName}</p>
            <p className="text-[10px] text-slate-400">Manage Account</p>
          </div>
        </button>
        <button onClick={() => signOut()} aria-label="Sign out" className="p-1.5 rounded-lg hover:bg-white/5 transition">
          <LogOut className="w-4 h-4 text-slate-400 hover:text-[#e8602e] transition" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
