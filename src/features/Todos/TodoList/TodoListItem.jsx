import { useState } from "react";
import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import {
  MAX_TODO_TITLE_LENGTH,
  getTodoTitleError,
} from "../../../utils/todoValidation";
import buttons from "../../../shared/buttons.module.css";
import styles from "./TodoListItem.module.css";

function TodoListItem({ todo, onCompleteTodo, onUpdateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);
  const [titleError, setTitleError] = useState("");

  const handleCancel = () => {
    setWorkingTitle(todo.title);
    setTitleError("");
    setIsEditing(false);
  };

  const handleEdit = (event) => {
    setWorkingTitle(event.target.value);
    if (titleError) setTitleError("");
  };

  const handleUpdate = (event) => {
    event.preventDefault();
    // Ignore form submits when not in edit mode
    if (!isEditing) return;
    const error = getTodoTitleError(workingTitle);
    if (error) {
      setTitleError(error);
      return;
    }
    onUpdateTodo({ ...todo, title: workingTitle.trim() });
    setIsEditing(false);
  };

  return (
    <li className={styles.item}>
      <form
        onSubmit={handleUpdate}
        className={isEditing ? styles.editForm : styles.form}
      >
        {isEditing ? (
          <>
            <TextInputWithLabel
              elementId={`editTitle${todo.id}`}
              labelText="Todo"
              value={workingTitle}
              onChange={handleEdit}
              maxLength={MAX_TODO_TITLE_LENGTH}
              error={titleError}
            />
            <button
              type="button"
              onClick={handleCancel}
              className={`${buttons.button} ${buttons.secondary}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`${buttons.button} ${buttons.primary}`}
            >
              Update
            </button>
          </>
        ) : (
          <>
            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                id={`checkbox${todo.id}`}
                checked={todo.isCompleted}
                onChange={() => onCompleteTodo(todo.id)}
                aria-label={`Mark "${todo.title}" as ${
                  todo.isCompleted ? "active" : "completed"
                }`}
                className={styles.checkbox}
              />
            </label>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              title="Edit todo"
              className={`${styles.title} ${
                todo.isCompleted ? styles.completed : ""
              }`}
            >
              {todo.title}
            </button>
          </>
        )}
      </form>
    </li>
  );
}

export default TodoListItem;
