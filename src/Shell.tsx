import { useState, type ReactNode } from "react";
import {
  BarChart3, Bot, CircleHelp, Contact, Filter, House, Inbox, Megaphone, MessageSquareQuote,
  PanelLeft, ReceiptIndianRupee, Repeat2, Search, Settings, ShoppingBag, Workflow, type LucideIcon,
} from "lucide-react";
import { SpurMark } from "./icons";

const groups: { label?: string; items: [string, LucideIcon][] }[] = [
  { items: [["Home", House], ["Inbox", Inbox], ["Analytics", BarChart3]] },
  { label: "Engage", items: [["Broadcasts", Megaphone], ["Message Templates", MessageSquareQuote]] },
  { label: "Automate", items: [["AI Agents", Bot], ["Workflows", Workflow], ["Comment to DM", Repeat2]] },
  { label: "Audience", items: [["Contacts", Contact], ["Segments & Tags", Filter], ["Orders", ShoppingBag], ["Payments", ReceiptIndianRupee]] },
];

interface Props { workspace: string; plan: string; unread?: number; onElsewhere: (page: string) => void; children: ReactNode }

export function Shell({ workspace, plan, unread = 0, onElsewhere, children }: Props) {
  const [open, setOpen] = useState(() => window.innerWidth > 900);
  const go = (page: string) => { if (page !== "Home") onElsewhere(page); if (window.innerWidth <= 900) setOpen(false); };
  const item = ([name, Icon]: [string, LucideIcon]) => (
    <li key={name}>
      <button type="button" className="nav-item" aria-current={name === "Home" ? "page" : undefined} onClick={() => go(name)}>
        <Icon size={16} aria-hidden="true" /><span>{name}</span>
        {name === "Inbox" && unread > 0 && <span className="count">{unread}<span className="sr-only"> unread</span></span>}
      </button>
    </li>
  );
  return (
    <div className={`shell ${open ? "nav-open" : ""}`}>
      <aside className="sidebar" id="sidebar" hidden={!open}>
        <div className="brand"><SpurMark /><span>Spur</span></div>
        <nav aria-label="Main navigation">
          {groups.map((g, i) => (
            <div key={i}>{g.label && <p className="nav-group">{g.label}</p>}<ul>{g.items.map(item)}</ul></div>
          ))}
        </nav>
        <ul className="nav-end">{item(["Settings", Settings])}</ul>
      </aside>
      {open && <button type="button" className="scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <div className="main">
        <header className="topbar">
          <button type="button" className="icon-btn" aria-expanded={open} aria-controls="sidebar" aria-label={open ? "Hide menu" : "Show menu"} onClick={() => setOpen(!open)}><PanelLeft size={16} /></button>
          <button type="button" className="search" onClick={() => onElsewhere("Search")}><Search size={14} aria-hidden="true" /><span>Search…</span><kbd>Ctrl</kbd><kbd>K</kbd></button>
          <div className="topbar-end">
            <button type="button" className="icon-btn" aria-label="Help" onClick={() => onElsewhere("Help")}><CircleHelp size={16} /></button>
            <span className="avatar" aria-hidden="true">E</span>
            <div className="account"><strong>owner@example.com</strong><span>{workspace}, {plan}</span></div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
