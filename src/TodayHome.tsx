import { useRef, useState } from "react";
import { CalendarDays, Plug, Rocket, SquareDashed } from "lucide-react";
import { ChannelIcon } from "./icons";
import type { ChannelId } from "./data";

// A rebuild of Spur's Home as a new account saw it on 28 December 2026, for comparison only.
const outcomes = {
  banner: ["Works", "Opens a channel picker. It says the 14-day trial starts when you connect."],
  whatsapp: ["Dead end", "Opens WhatsApp settings. The Connect WhatsApp button is disabled, and the page says: \"Upgrade to a paid plan to connect channels.\""],
  plan: ["Wrong moment", "Opens billing, although the free trial hasn't been used yet."],
  manage: ["Dead end", "Opens a page that says: \"We couldn't find that page.\""],
  instagram: ["Works", "Opens Instagram settings with a working Connect button."],
  seats: ["Two links, one page", "Team and Invite both open the same Users page. That page says \"1 seat left on your plan\", while Home says \"Unlimited on your plan\"."],
  other: ["Not checked", "I didn't follow this one while testing."],
} as const;
type Outcome = keyof typeof outcomes;

const list: [ChannelId, string, string, Outcome][] = [
  ["whatsapp", "WhatsApp", "Broadcasts, order updates and the AI agent on the number customers already use.", "whatsapp"],
  ["instagram", "Instagram", "Answer DMs and turn comments into conversations.", "instagram"],
  ["messenger", "Messenger", "Page messages land in the same inbox.", "other"],
];

export function TodayHome() {
  const [shown, setShown] = useState<Outcome>("banner");
  const dialog = useRef<HTMLDialogElement>(null);
  const show = (o: Outcome) => () => { setShown(o); dialog.current?.showModal(); };
  const [title, text] = outcomes[shown];
  return (
    <>
      <div className="banner"><Plug size={14} aria-hidden="true" /><p><b>Your trial hasn't started.</b> Connect a channel to start your 14-day trial and begin receiving messages.</p>
        <button type="button" className="btn primary tiny" onClick={show("banner")}>Connect a channel</button></div>
      <main className="page today">
        <div className="page-head"><h1>Good evening</h1><p>Here's how Furnished Homes for Rent in Delhi NCR is doing · last 30 days</p></div>
        <p className="needs"><b>1 thing needs you</b> · 1 more to look at</p>
        <div className="split even">
          <div className="alert red"><span className="alert-icon"><SquareDashed size={16} /></span><div><p><b>Spur is in view-only mode.</b> Without a plan, automations, AI replies and broadcasts are off and new messages are not received.</p>
            <button type="button" className="btn danger" onClick={show("plan")}>Choose a plan</button></div></div>
          <div className="alert blue"><span className="alert-icon"><Rocket size={16} /></span><div><p><b>Connect WhatsApp to get more out of Spur.</b> Recover abandoned carts and confirm orders automatically. Most stores see their first recovered cart within a day.</p>
            <div className="pair"><button type="button" className="btn primary" onClick={show("whatsapp")}>Connect WhatsApp</button><button type="button" className="link" onClick={show("other")}>Later</button></div></div></div>
        </div>
        <section><div className="card-head"><h2>Results</h2><span className="btn as-text"><CalendarDays size={14} aria-hidden="true" />Last 30 days</span></div>
          <div className="card zero"><strong>0</strong><p>Conversations, vs the 30 days before.</p></div></section>
        <section><h2>Running now</h2><div className="card zero short"><strong>0</strong><p>waiting · everyone answered</p></div></section>
        <section><h2>Worth a look</h2>
          <div className="split even">
            <div className="card"><div className="card-head"><h3>Unread</h3></div><p className="caught"><b>You're all caught up</b>Unread conversations show up here as they arrive.</p></div>
            <div className="card"><div className="card-head"><h3>Channels</h3><button type="button" className="link" onClick={show("manage")}>Manage</button></div>
              <ul className="rows">{list.map(([id, name, does, o]) => <li key={id}><ChannelIcon id={id} /><span><strong>{name}</strong><span>{does}</span></span><button type="button" className="link" aria-label={`Connect ${name}`} onClick={show(o)}>Connect</button></li>)}</ul></div>
          </div></section>
        <section><h2>Resources</h2><div className="card seats"><span>Seats</span><strong>1</strong><p>Unlimited on your plan</p>
          <div><button type="button" className="link" onClick={show("seats")}>Team</button><button type="button" className="btn" onClick={show("seats")}>Invite</button></div></div></section>
        <p className="running"><span><b>Everything else is running.</b> Checked just now.</span></p>
      </main>
      <dialog ref={dialog} aria-labelledby="outcome-title">
        <h2 id="outcome-title">{title}</h2><p>{text}</p>
        <div className="actions"><button type="button" className="btn primary" autoFocus onClick={() => dialog.current?.close()}>Close</button></div>
      </dialog>
    </>
  );
}
