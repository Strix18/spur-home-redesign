import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, Check, ExternalLink, Pencil, SendHorizontal } from "lucide-react";
import { fallback, samples, type Reply } from "./data";

type Message = { from: "you" } & { text: string } | { from: "agent" } & Reply;

interface Props { name: string; onRename: (name: string) => void; liveOn?: string }

export function AgentPreview({ name, onRename, liveOn }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [left, setLeft] = useState(28);
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(name);
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const editButton = useRef<HTMLButtonElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { if (messages.length) log.current?.scrollTo({ top: log.current.scrollHeight }); }, [messages, typing]);

  function ask(question: string) {
    const text = question.trim();
    if (!text || typing || left === 0) return;
    setMessages((m) => [...m, { from: "you", text }]);
    setDraft("");
    setLeft((n) => n - 1);
    setTyping(true);
    const reply = samples.find((s) => s.question === text)?.reply ?? fallback;
    timer.current = window.setTimeout(() => {
      setMessages((m) => [...m, { from: "agent", ...reply }]);
      setTyping(false);
    }, 700);
  }

  function closeEdit() { setEditing(false); window.setTimeout(() => editButton.current?.focus()); }
  function save(e: FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    onRename(newName.trim());
    closeEdit();
  }

  const asked = messages.filter((m) => m.from === "you").map((m) => m.text);
  const remaining = samples.filter((s) => !asked.includes(s.question));

  return (
    <section className="card agent" aria-label="Your AI agent">
      <div className="agent-head">
        <span className="agent-icon" aria-hidden="true"><Bot size={18} /></span>
        {editing ? (
          <form className="rename" onSubmit={save}>
            <label className="sr-only" htmlFor="agent-name">Agent name</label>
            <input id="agent-name" autoFocus maxLength={40} value={newName} onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") { setNewName(name); closeEdit(); } }} />
            <button type="submit" className="icon-btn" aria-label="Save name" disabled={!newName.trim()}><Check size={16} /></button>
          </form>
        ) : (
          <div className="agent-name">
            <h2>{name}</h2>
            <button ref={editButton} type="button" className="icon-btn small" aria-label="Rename agent" onClick={() => { setNewName(name); setEditing(true); }}><Pencil size={13} /></button>
          </div>
        )}
        <span className={`status ${liveOn ? "live" : ""}`}>{liveOn ? `Live on ${liveOn}` : "Not live yet"}</span>
      </div>

      <div className="chat" ref={log} role="log" aria-label="Test chat" tabIndex={0}>
        {messages.length === 0 && (
          <div className="chat-intro"><strong>Try it as a customer</strong><p>It has read easeyourlease.in. Only you can see this chat.</p></div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.from === "you" ? "you" : "reply"}`}>
            <span className="sr-only">{m.from === "you" ? "You: " : `${name}: `}</span>
            <p>{m.text}</p>
            {m.from === "agent" && m.link && (
              <a href={m.link.href} target="_blank" rel="noreferrer">{m.link.label}<ExternalLink size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            )}
          </div>
        ))}
        {typing && <div className="bubble reply typing" aria-label="Agent is typing"><i /><i /><i /></div>}
        {!typing && remaining.length > 0 && (
          <ul className="suggestions" aria-label="Suggested questions">
            {remaining.slice(0, messages.length ? 2 : 4).map((s) => <li key={s.question}><button type="button" onClick={() => ask(s.question)}>{s.question}</button></li>)}
          </ul>
        )}
      </div>

      <form className="composer" onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
        <label className="sr-only" htmlFor="test-message">Test message</label>
        <input id="test-message" placeholder="Ask your agent something" value={draft} onChange={(e) => setDraft(e.target.value)} disabled={left === 0} />
        <button type="submit" className="send" aria-label="Send" disabled={!draft.trim() || typing || left === 0}><SendHorizontal size={16} /></button>
      </form>
      <p className="fine">{left} of 30 free test messages left</p>
    </section>
  );
}
