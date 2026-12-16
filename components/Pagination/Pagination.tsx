import ReactPaginate from "react-paginate";
import css from "./Pagination.module.css";
interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}
export default function Pagination({
  page,
  pageCount,
  onPageChange,
}: PaginationProps) {
  return (
    <ReactPaginate
      pageCount={pageCount}
      forcePage={page - 1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      previousLabel="‹"
      nextLabel="›"
      containerClassName={css.pagination}
      activeClassName={css.active}
      renderOnZeroPageCount={null}
    />
  );
}
