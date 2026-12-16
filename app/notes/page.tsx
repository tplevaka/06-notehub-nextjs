import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes } from "../../lib/api";
import NotesClient from "./Notes.client";
export const dynamic = "force-dynamic";
export default async function Notes() {
  const cache = new QueryClient();
  await cache.prefetchQuery({
    queryKey: ["notes", 1, ""],
    queryFn: () => fetchNotes({ page: 1, perPage: 12, search: "" }),
  });
  return (
    <HydrationBoundary state={dehydrate(cache)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
