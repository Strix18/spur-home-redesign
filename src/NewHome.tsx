import { useEffect, useRef, useState } from "react";
import { CircleAlert, LoaderCircle } from "lucide-react";
import { AgentPreview } from "./AgentPreview";
import { channelById, channels, samples, type ChannelId, type View } from "./data";
import { ChannelIcon } from "./icons";
import { Team, type Invite } from "./Team";

interface Props {
  stage: Exclude<View, "today">;
  connected: ChannelId;
  brand: string;
  onConnected: (id: ChannelId) => void;
  onFirstMessage: () => void;
  onElsewhere: (page: string) => void;
}

const trialEnd = () => new Date(Date.now() + 14 * 864e5).toLocaleDateString("en-IN", { day: "numeric", month: "long" });

export function NewHome({ stage, connected, brand, onConnected, onFirstMessage, onElsewhere }: Props) {
  const [agentName, setAgentName] = useState(`${brand} Assistant`);
  const [picked, setPicked] = useState<ChannelId>("whatsapp");
  const [cancelled, setCancelled] = useState<ChannelId | null>(null);
  const [sending, setSending] = useState(false);
  const [invited, setInvited] = useState<Invite[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const timer = useRef<number | undefined>(undefined);

  // Move focus to the new heading when the page changes, so screen reader users hear what happened.
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    setSending(false);
    setCancelled(null);
    heading.current?.focus();
  }, [stage]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const channel = channelById(picked);
  const live = channelById(connected);
  const others = channels.filter((c) => c.id !== connected);

  function cancel() { dialog.current?.close(); }
  function finish() { setCancelled(null); dialog.current?.close("done"); onConnected(picked); }
  function sendTest() { setSending(true); timer.current = window.setTimeout(onFirstMessage, 1100); }

  const team = <Team invited={invited} onElsewhere={onElsewhere} onInvite={(i) => setInvited((all) => [...all, i])}
    onRemove={(email) => setInvited((all) => all.filter((i) => i.email !== email))} />;
  const running = <p className="running"><span><b>Spur is running normally.</b> Checked just now.</span></p>;

  if (stage === "before") return (
    <main className="page">
      <div className="page-head">
        <h1 ref={heading} tabIndex={-1}>Your agent is ready. Put it where customers message you.</h1>
        <p>Spur can't receive messages or reply to customers until you connect a channel.</p>
      </div>
      <div className="split">
        <section className="card connect" aria-labelledby="connect-title">
          <h2 id="connect-title">Connect your first channel</h2>
          <p className="muted">Pick one to start. You can add the others any time.</p>
          <fieldset>
            <legend className="sr-only">Channel</legend>
            {channels.map((c) => (
              <label key={c.id} className={`option ${picked === c.id ? "picked" : ""}`}>
                <ChannelIcon id={c.id} />
                <span className="option-text">
                  <span className="option-name">{c.name}{c.offer && <em>{c.offer}</em>}</span>
                  <span className="option-does">{c.does}</span>
                  {picked === c.id && <span className="option-needs">{c.needs}</span>}
                </span>
                <input type="radio" name="channel" value={c.id} checked={picked === c.id} onChange={() => { setPicked(c.id); setCancelled(null); }} />
              </label>
            ))}
          </fieldset>
          <div role="status">
            {cancelled && <p className="notice"><CircleAlert size={16} aria-hidden="true" /><span>{channelById(cancelled).name} isn't connected. Your trial hasn't started and you can try again.</span></p>}
          </div>
          <button type="button" className="btn primary wide" onClick={() => dialog.current?.showModal()}>Connect {channel.name}</button>
          <p className="terms"><strong>This starts your 14-day free trial.</strong> No card needed.</p>
        </section>
        <AgentPreview name={agentName} onRename={setAgentName} />
      </div>
      {team}
      <div className="quiet">
        <p>Your results and unread messages will show here after your first conversation.</p>
        <div>
          <button type="button" className="link" onClick={() => onElsewhere("Get help connecting")}>Get help connecting</button>
          <button type="button" className="link" onClick={() => onElsewhere("Plans")}>See plans</button>
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="dialog-title" onClose={(e) => { if (e.currentTarget.returnValue !== "done") setCancelled(picked); e.currentTarget.returnValue = ""; }}>
        <ChannelIcon id={picked} />
        <h2 id="dialog-title">Connect {channel.name}</h2>
        <p>{channel.name === "Live chat" ? "Spur's widget setup opens here." : `The ${channel.id === "instagram" ? "Instagram" : "Facebook"} login opens here.`} This prototype doesn't connect a real account.</p>
        <div className="actions">
          <button type="button" className="btn" onClick={cancel}>Cancel</button>
          <button type="button" className="btn primary" autoFocus onClick={finish}>Finish connecting</button>
        </div>
      </dialog>
    </main>
  );

  if (stage === "connected") return (
    <main className="page">
      <div className="page-head">
        <h1 ref={heading} tabIndex={-1}>Your agent is live on {live.name}</h1>
        <p>Your free trial has started and runs until {trialEnd()}.</p>
      </div>
      <div className="split">
        <section className="card connect" aria-labelledby="first-title">
          <h2 id="first-title">Check it with a real message</h2>
          <p className="muted">Write to your business the way a customer would. The chat will show up in your inbox.</p>
          <button type="button" className="btn primary wide" onClick={sendTest} disabled={sending}>
            {sending ? <><LoaderCircle size={16} className="spin" aria-hidden="true" />Waiting for your message</> : `Message it on ${live.name}`}
          </button>
          <h3>Add another channel</h3>
          <ul className="rows">
            {others.map((c) => (
              <li key={c.id}><ChannelIcon id={c.id} /><span><strong>{c.name}</strong><span>{c.does}</span></span>
                <button type="button" className="btn" aria-label={`Connect ${c.name}`} onClick={() => onElsewhere(`Connect ${c.name}`)}>Connect</button></li>
            ))}
          </ul>
        </section>
        <AgentPreview name={agentName} onRename={setAgentName} liveOn={live.name} />
      </div>
      {team}
      {running}
    </main>
  );

  return (
    <main className="page">
      <div className="page-head row">
        <div>
          <h1 ref={heading} tabIndex={-1}>Your first conversation is in</h1>
          <p>{agentName} answered it on {live.name}. Nothing needs you right now.</p>
        </div>
        <p className="trial">14 days left in your trial <button type="button" className="link" onClick={() => onElsewhere("Plans")}>See plans</button></p>
      </div>
      <section aria-labelledby="results-title">
        <h2 id="results-title">Today</h2>
        <dl className="card results">
          <div><dt>Conversations</dt><dd>1</dd></div>
          <div><dt>Answered by your agent</dt><dd>1</dd></div>
          <div><dt>Waiting for you</dt><dd>0</dd></div>
        </dl>
      </section>
      <div className="split even">
        <section className="card" aria-labelledby="recent-title">
          <div className="card-head"><h2 id="recent-title">Recent conversations</h2><button type="button" className="link" onClick={() => onElsewhere("Inbox")}>Open inbox</button></div>
          <ul className="rows">
            <li><ChannelIcon id={connected} /><span><strong>Your test message</strong><span>{samples[1].question}</span></span><span className="status live">Answered</span></li>
          </ul>
        </section>
        <section className="card" aria-labelledby="channels-title">
          <div className="card-head"><h2 id="channels-title">Channels</h2></div>
          <ul className="rows">
            <li><ChannelIcon id={connected} /><span><strong>{live.name}</strong><span>{live.does}</span></span><span className="status live">Connected</span></li>
            {others.slice(0, 2).map((c) => (
              <li key={c.id}><ChannelIcon id={c.id} /><span><strong>{c.name}</strong><span>{c.does}</span></span>
                <button type="button" className="btn" aria-label={`Connect ${c.name}`} onClick={() => onElsewhere(`Connect ${c.name}`)}>Connect</button></li>
            ))}
          </ul>
        </section>
      </div>
      {team}
      {running}
    </main>
  );
}
