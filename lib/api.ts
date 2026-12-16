import axios from "axios";
import type { NewNote, Note } from "../types/note";

const client = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: { Authorization: "Bearer " + process.env.NEXT_PUBLIC_NOTEHUB_TOKEN },
});
interface FetchNotesParams {
  page: number;
  perPage: number;
  search: string;
}
interface NotesResponse {
  notes: Note[];
  totalPages: number;
}
export async function fetchNotes(
  params: FetchNotesParams,
  signal?: AbortSignal,
) {
  const { data } = await client.get<NotesResponse>("/notes", {
    params,
    signal,
  });
  return data;
}
export async function createNote(note: NewNote) {
  const { data } = await client.post<Note>("/notes", note);
  return data;
}
export async function deleteNote(id: string) {
  const { data } = await client.delete<Note>(
    "/notes/" + encodeURIComponent(id),
  );
  return data;
}

export async function fetchNoteById(id: string) {
  const { data } = await client.get<Note>("/notes/" + encodeURIComponent(id));
  return data;
}
