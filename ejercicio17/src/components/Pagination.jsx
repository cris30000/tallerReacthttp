import styles from "../styles/Pagination.module.css";

const Pagination = ({ page, totalPages, setPage }) => {
  return (
    <div className={styles.pagination}>
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        ⬅ Anterior
      </button>

      <span>
        Página <b>{page}</b> de <b>{totalPages}</b>
      </span>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
      >
        Siguiente ➡
      </button>
    </div>
  );
};

export default Pagination;