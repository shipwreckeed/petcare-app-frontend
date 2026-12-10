import { PawIcon, PersonIcon } from "./Icons";

export default function Placeholder({ label, className = "", person = false }: { label: string; className?: string; person?: boolean }) {
  return <div className={`ph ${className}`} role="img" aria-label={label}>{person ? <PersonIcon /> : <PawIcon />}</div>;
}
