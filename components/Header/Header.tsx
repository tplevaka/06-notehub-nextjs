import Link from "next/link";
import css from "./Header.module.css";
export default function Header() {
  return (
    <header className={css.header}>
      <Link href="/">NoteHub</Link>
      <nav aria-label="Main navigation">
        <Link href="/">Home</Link>
        <Link href="/notes">Notes</Link>
      </nav>
    </header>
  );
}
