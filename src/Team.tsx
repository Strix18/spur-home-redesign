import { useRef, useState, type FormEvent } from "react";

// Roles and the seat count come from Spur's own Users page on a new account.
const roles = ["Support Agent", "Marketing Lead", "Admin"];
const seats = 2;
const you = "owner@example.com";

export interface Invite { email: string; role: string }
interface Props { invited: Invite[]; onInvite: (i: Invite) => void; onRemove: (email: string) => void; onElsewhere: (page: string) => void }

export function Team({ invited, onInvite, onRemove, onElsewhere }: Props) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [error, setError] = useState("");
  const [said, setSaid] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const left = seats - 1 - invited.length;

  function submit(e: FormEvent) {
    e.preventDefault();
    const to = email.trim();
    const problem = !to ? "Enter their email address." : !/^\S+@\S+\.\S+$/.test(to) ? "That email doesn't look complete. Check it and try again."
      : to.toLowerCase() === you ? "You're already on the team." : "";
    setError(problem);
    if (problem) { field.current?.focus(); return; }
    onInvite({ email: to, role });
    setSaid(`${to} added as ${role}.`);
    setEmail("");
    title.current?.focus();
  }
  function remove(address: string) {
    onRemove(address);
    setSaid(`Invite to ${address} cancelled.`);
    title.current?.focus();
  }

  return (
    <section className="card team" aria-labelledby="team-title">
      <div className="team-head">
        <h2 id="team-title" ref={title} tabIndex={-1}>Your team</h2>
        <span>{1 + invited.length} of {seats} seats used</span>
      </div>
      <p className="sr-only" role="status">{said}</p>
      <div className="team-body">
        <ul className="people">
          <li><span className="avatar" aria-hidden="true">O</span><span><strong>{you}</strong><span>Owner. New chats come to you first.</span></span></li>
          {invited.map((i) => (
            <li key={i.email}><span className="avatar wait" aria-hidden="true">{i.email[0].toUpperCase()}</span>
              <span><strong>{i.email}</strong><span>{i.role}. Invited, hasn't joined yet.</span></span>
              <button type="button" className="link" aria-label={`Cancel the invite to ${i.email}`} onClick={() => remove(i.email)}>Cancel invite</button></li>
          ))}
        </ul>
        {left > 0 ? (
          <form className="invite" noValidate onSubmit={submit}>
            <div><label htmlFor="invite-email">Invite someone to help with chats</label>
              <input id="invite-email" ref={field} type="email" autoComplete="off" placeholder="name@company.com" value={email} aria-invalid={error !== ""} aria-describedby="invite-note"
                onChange={(e) => { setEmail(e.target.value); setError(""); }} /></div>
            <div className="role"><label htmlFor="invite-role">Role</label>
              <select id="invite-role" value={role} onChange={(e) => setRole(e.target.value)}>{roles.map((r) => <option key={r}>{r}</option>)}</select></div>
            <button type="submit" className="btn">Invite</button>
            <p id="invite-note" className={error ? "error" : ""} role={error ? "alert" : undefined}>{error || `${left} seat left on your plan. This prototype doesn't send a real invite.`}</p>
          </form>
        ) : (
          <div className="full"><p><strong>Both seats are used.</strong> A bigger plan adds more, or cancel the invite to free one.</p>
            <button type="button" className="btn" onClick={() => onElsewhere("Plans")}>See plans</button></div>
        )}
      </div>
    </section>
  );
}
