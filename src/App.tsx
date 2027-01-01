import { useEffect, useRef, useState } from "react";
import type { ChannelId, View } from "./data";
import { NewHome } from "./NewHome";
import { Shell } from "./Shell";
import { TodayHome } from "./TodayHome";

const brand = "Ease Your Lease";
const views: [View, string][] = [["today", "Today's Home"], ["before", "New: before connecting"], ["connected", "New: just connected"], ["active", "New: first conversation"], ["busy", "New: a busy week"]];
const fromHash = (): View => views.find(([v]) => `#${v}` === location.hash)?.[0] ?? "before";

export function App() {
  const [view, setView] = useState<View>(fromHash);
  const [connected, setConnected] = useState<ChannelId>("whatsapp");
  const [toast, setToast] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const sync = () => setView(fromHash());
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    document.querySelector(".proto [aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [view]);

  const go = (v: View) => { location.hash = v; };
  function elsewhere(page: string) {
    setToast(`${page} isn't part of this prototype. Only Home is built.`);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 4000);
  }

  return (
    <>
      <nav className="proto" aria-label="Prototype views">
        <span>Prototype</span>
        <div>{views.map(([v, label]) => <a key={v} href={`#${v}`} aria-current={v === view ? "page" : undefined}>{label}</a>)}</div>
      </nav>
      <Shell workspace={view === "today" ? "Furnished Homes for Rent in Delhi NCR" : brand} plan={view === "busy" ? "Paid plan" : view === "connected" || view === "active" ? "Trial" : "Free"}
        unread={0} onElsewhere={elsewhere}>
        {view === "today" ? <TodayHome /> : (
          <NewHome stage={view} connected={connected} brand={brand} onElsewhere={elsewhere}
            onConnected={(id) => { setConnected(id); go("connected"); }} onFirstMessage={() => go("active")} />
        )}
      </Shell>
      <div className="toast" role="status" data-show={toast !== ""}>{toast}</div>
    </>
  );
}
