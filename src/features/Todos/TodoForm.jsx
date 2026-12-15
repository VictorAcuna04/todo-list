import { useRef, useState } from "react";
import TextInputWithLabel from "../../shared/TextInputWithLabel";
import {
  MAX_TODO_TITLE_LENGTH,
  getTodoTitleError,
} from "../../utils/todoValidation";
import buttons from "../../shared/buttons.module.css";
import styles from "./TodoForm.module.css";

function TodoForm({ onAddTodo }) {
  const [workingTodoTitle, setWorkingTodoTitle] = useState("");
  const [titleError, setTitleError] = useState("");
  const inputRef = useRef();

  const handleChange = (event) => {
    setWorkingTodoTitle(event.target.value);
    if (titleError) setTitleError("");
  };

  const handleAddTodo = (event) => {
    event.preventDefault();
    const error = getTodoTitleError(workingTodoTitle);
    if (error) {
      setTitleError(error);
      inputRef.current.focus();
      return;
    }
    onAddTodo(workingTodoTitle.trim());
    setWorkingTodoTitle("");
    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleAddTodo} className={styles.form}>
      <TextInputWithLabel
        elementId="todoTitle"
        labelText="Todo"
        ref={inputRef}
        value={workingTodoTitle}
        onChange={handleChange}
        maxLength={MAX_TODO_TITLE_LENGTH}
        error={titleError}
      />
      <button
        type="submit"
        className={`${buttons.button} ${buttons.primary}`}
      >
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;
