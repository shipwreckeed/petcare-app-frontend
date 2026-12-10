import Link from "next/link";
import { PawIcon } from "./Icons";

export default function Logo({ href = "/inicio" }: { href?: string }) {
  return (
    <Link className="logo" href={href}><PawIcon />PETCARE</Link>
  );
}
