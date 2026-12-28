import { siInstagram, siMessenger, siWhatsapp } from "simple-icons";
import { MessageCircleMore } from "lucide-react";
import type { ChannelId } from "./data";

const brand = { whatsapp: siWhatsapp, instagram: siInstagram, messenger: siMessenger };

export function ChannelIcon({ id }: { id: ChannelId }) {
  return (
    <span className={`channel-icon ${id}`} aria-hidden="true">
      {id === "livechat" ? <MessageCircleMore size={18} /> : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d={brand[id].path} /></svg>
      )}
    </span>
  );
}

export function SpurMark() {
  return (
    <span className="mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 8.5 18.5 7l1 9.5a2.5 2.5 0 0 1-2.4 2.7H11L7 22v-2.8H6.300A2.500 2.500 0 0 1 3.800 16.500Z" />
        <path d="M8.500 8V6.500a3.200 3.200 0 0 1 6.400-.5v1.300M8.800 13.500c1.500 2 4.700 1.800 6-.4" />
      </svg>
    </span>
  );
}
