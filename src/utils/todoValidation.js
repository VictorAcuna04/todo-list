export const MAX_TODO_TITLE_LENGTH = 100;

export function getTodoTitleError(title) {
  const trimmedTitle = title.trim();
  if (trimmedTitle === "") {
    return "Todo title cannot be empty.";
  }
  if (trimmedTitle.length > MAX_TODO_TITLE_LENGTH) {
    return `Todo title must be ${MAX_TODO_TITLE_LENGTH} characters or fewer.`;
  }
  return "";
}

export function isValidTodoTitle(title) {
  return getTodoTitleError(title) === "";
}
