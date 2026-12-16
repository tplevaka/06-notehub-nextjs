"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchNoteById } from "../../../lib/api";
import css from "../../page.module.css";
export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();
  const {
    data: note,
    isPending,
    error,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });
  return (
    <main className={css.main}>
      <Link href="/notes">Back to notes</Link>
      {isPending ? (
        <p role="status">Loading note…</p>
      ) : error ? (
        <p role="alert">Could not fetch the note. {error.message}</p>
      ) : !note ? (
        <p>Note not found.</p>
      ) : (
        <article>
          <h1>{note.title}</h1>
          <p>{note.tag}</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{note.content}</p>
          <time dateTime={note.createdAt}>{note.createdAt.slice(0, 10)}</time>
        </article>
      )}
    </main>
  );
}
