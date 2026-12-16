import css from "./Footer.module.css";
export default function Footer() {
  return (
    <footer className={css.footer}>
      <p>NoteHub. All rights reserved.</p>
      <p>
        Developer: Tymofii Plevaka ·{" "}
        <a href="https://github.com/tplevaka">GitHub</a>
      </p>
    </footer>
  );
}
