import ActionButton from "./ActionButton";
import { markMessage } from "@/app/admin/actions";

// Contact form se aaye messages. Jinka jawab de diya wo neeche chale jaate hain.
export default function MessageList({ messages }) {
  if (messages.length === 0) return <p className="text-body-md text-muted">No messages yet.</p>;

  return (
    <ul className="bg-surface-low border border-outline-variant rounded">
      {messages.map((m) => (
        <li key={m.id} className={`px-5 py-4 border-b border-outline-variant last:border-b-0 flex flex-col gap-1 ${m.handled ? "text-muted" : ""}`}>
          <p className="text-body-md">
            <strong>{m.name}</strong> · {m.subject}
          </p>
          <p className="text-body-sm text-muted break-words">
            <a href={`mailto:${m.email}`} className="underline">{m.email}</a> ·{" "}
            {new Date(m.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Paris" })}
          </p>
          <p className="text-body-md whitespace-pre-line break-words">{m.message}</p>
          <ActionButton action={markMessage.bind(null, m.id, !m.handled)}>{m.handled ? "Mark as not done" : "Mark as done"}</ActionButton>
        </li>
      ))}
    </ul>
  );
}
