import styles from "./forms.module.css";

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className={styles.field}>
      <label htmlFor="filterInput" className={styles.label}>
        Search todos
      </label>
      <input
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={(event) => onFilterChange(event.target.value)}
        placeholder="Search by title..."
        maxLength={100}
        className={styles.input}
      />
    </div>
  );
}

export default FilterInput;
