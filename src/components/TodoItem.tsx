import type { Ref } from "react";
import { CheckIcon, DragHandleIcon, PencilIcon } from "./icons";

type TodoItemProps = {
  id: string;
  title: string;
  completed: boolean;
  isDragging?: boolean;
  isJustMoved?: boolean;
  handleRef?: Ref<HTMLButtonElement>;
  toggleTodo: (id: string, completed: boolean) => void;
  deleteTodo: (id: string) => void;
  onEdit: (id: string) => void;
};

export function TodoItem({
  id,
  title,
  completed,
  isDragging = false,
  isJustMoved = false,
  handleRef,
  toggleTodo,
  deleteTodo,
  onEdit,
}: TodoItemProps) {
  return (
    <div
      className={[
        "todo-item",
        completed ? "completed" : "",
        isDragging ? "is-dragging-source" : "",
        isJustMoved ? "is-just-moved" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="todo-content">
        <button
          ref={handleRef}
          type="button"
          className="drag-handle"
          aria-label={`Drag to reorder ${title}`}
        >
          <DragHandleIcon />
        </button>
        <label className="todo-label">
          <span className="custom-checkbox">
            <input
              type="checkbox"
              checked={completed}
              onChange={(event) => toggleTodo(id, event.target.checked)}
            />
            {completed && <CheckIcon />}
          </span>
          <span className="todo-title">{title}</span>
        </label>
      </div>
      <div className="todo-actions">
        <button
          type="button"
          className="todo-edit-btn"
          aria-label={`Edit todo ${title}`}
          onClick={() => onEdit(id)}
        >
          <PencilIcon />
        </button>
        <button
          type="button"
          onClick={() => deleteTodo(id)}
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

type TodoDragGhostProps = {
  title: string;
  completed: boolean;
};

/** Floating clone while dragging — same idea as Cletter section DragGhost. */
export function TodoDragGhost({ title, completed }: TodoDragGhostProps) {
  return (
    <div className="todo-ghost">
      <span className="drag-handle" aria-hidden="true">
        <DragHandleIcon />
      </span>
      <span
        className={`custom-checkbox${completed ? " is-checked" : ""}`}
        aria-hidden="true"
      >
        {completed && <CheckIcon />}
      </span>
      <span className="todo-title">{title}</span>
    </div>
  );
}
