"use client";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import {
  createNote,
  deleteNote,
  fetchNotes,
} from "../../components/../lib/api";
import SearchBox from "../../components/SearchBox/SearchBox";
import NoteList from "../../components/NoteList/NoteList";
import NoteForm from "../../components/NoteForm/NoteForm";
import Pagination from "../../components/Pagination/Pagination";
import Modal from "../../components/Modal/Modal";
import css from "../../components/../components/App/App.module.css";

export default function NotesClient() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isOpen, setOpen] = useState(false);
  const cache = useQueryClient();
  const searchNotes = useDebouncedCallback((value: string) => {
    setPage(1);
    setSearch(value.trim());
  }, 350);
  const query = useQuery({
    queryKey: ["notes", page, search],
    queryFn: ({ signal }) => fetchNotes({ page, perPage: 12, search }, signal),
  });
  const creation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      setSearchInput("");
      searchNotes.cancel();
      setSearch("");
      setPage(1);
      setOpen(false);
      return cache.invalidateQueries({ queryKey: ["notes"] });
    },
  });
  const deletion = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => cache.invalidateQueries({ queryKey: ["notes"] }),
  });
  const pageCount = query.data?.totalPages;
  useEffect(() => {
    if (pageCount !== undefined && page > Math.max(1, pageCount))
      setPage(Math.max(1, pageCount));
  }, [page, pageCount]);

  function closeModal() {
    if (!creation.isPending) setOpen(false);
  }

  return (
    <main className={css.app}>
      <header className={css.toolbar}>
        <h1>NoteHub</h1>
        <SearchBox
          value={searchInput}
          onSearch={(value) => {
            setSearchInput(value);
            searchNotes(value);
          }}
        />
        {pageCount !== undefined && pageCount > 1 && page <= pageCount && (
          <Pagination
            page={page}
            pageCount={pageCount}
            onPageChange={setPage}
          />
        )}
        <button
          type="button"
          onClick={() => {
            creation.reset();
            setOpen(true);
          }}
        >
          Create note +
        </button>
      </header>
      {query.isPending && <p role="status">Loading notes…</p>}
      {query.isError && (
        <p role="alert">
          Unable to load notes.{" "}
          <button onClick={() => void query.refetch()}>Retry</button>
        </p>
      )}
      {deletion.isError && <p role="alert">Unable to delete the note.</p>}
      {query.data?.notes.length ? (
        <NoteList
          notes={query.data.notes}
          onDelete={(id) => deletion.mutate(id)}
          deletingId={deletion.isPending ? deletion.variables : undefined}
        />
      ) : (
        query.isSuccess && <p>No notes found.</p>
      )}
      {isOpen && (
        <Modal onClose={closeModal}>
          <NoteForm onCancel={closeModal} onSubmit={creation.mutateAsync} />
        </Modal>
      )}
    </main>
  );
}
