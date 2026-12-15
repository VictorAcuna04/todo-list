import { useSearchParams } from "react-router";
import styles from "./forms.module.css";

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = searchParams.get("status") || "all";

  const handleStatusChange = (status) => {
    const nextParams = new URLSearchParams(searchParams);

    if (status === "all") {
      nextParams.delete("status");
    } else {
      nextParams.set("status", status);
    }

    nextParams.set("page", "0");
    if (!nextParams.get("limit")) {
      nextParams.set("limit", "99");
    }

    setSearchParams(nextParams);
  };

  return (
    <div className={styles.field}>
      <label htmlFor="statusFilter" className={styles.label}>
        Show
      </label>
      <select
        id="statusFilter"
        value={currentStatus}
        onChange={(event) => handleStatusChange(event.target.value)}
        className={styles.select}
      >
        <option value="all">All Todos</option>
        <option value="active">Active Todos</option>
        <option value="completed">Completed Todos</option>
      </select>
    </div>
  );
}

export default StatusFilter;
