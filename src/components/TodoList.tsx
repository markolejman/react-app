import { useEffect, useState } from "react";
import { DragDropProvider, DragOverlay } from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";
import { TodoDragGhost, TodoItem } from "./TodoItem";
import type { Todo } from "../types/todo";

type TodoListProps = {
  todos: Todo[];
  toggleTodo: (id: string, completed: boolean) => void;
  deleteTodo: (id: string) => void;
  onEdit: (id: string) => void;
  onReorder: (todos: Todo[]) => void;
};

type SortableTodoProps = {
  todo: Todo;
  index: number;
  isJustMoved: boolean;
  toggleTodo: (id: string, completed: boolean) => void;
  deleteTodo: (id: string) => void;
  onEdit: (id: string) => void;
};

function SortableTodo({
  todo,
  index,
  isJustMoved,
  toggleTodo,
  deleteTodo,
  onEdit,
}: SortableTodoProps) {
  const { ref, handleRef, isDragging } = useSortable({
    id: todo.id,
    index,
  });

  return (
    <li
      ref={ref}
      className={isDragging ? "todo-sortable is-dragging-source" : "todo-sortable"}
      data-todo-id={todo.id}
    >
      <TodoItem
        {...todo}
        isDragging={isDragging}
        isJustMoved={isJustMoved}
        handleRef={handleRef}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        onEdit={onEdit}
      />
    </li>
  );
}

export function TodoList({
  todos,
  toggleTodo,
  deleteTodo,
  onEdit,
  onReorder,
}: TodoListProps) {
  const [justMovedId, setJustMovedId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (!justMovedId) return;
    const timeoutId = window.setTimeout(() => setJustMovedId(null), 500);
    return () => window.clearTimeout(timeoutId);
  }, [justMovedId]);

  const activeTodo = activeId
    ? todos.find((todo) => todo.id === activeId) ?? null
    : null;

  return (
    <DragDropProvider
      onDragStart={(event) => {
        const { source } = event.operation;
        if (!source) return;
        setActiveId(String(source.id));
      }}
      onDragEnd={(event) => {
        setActiveId(null);
        if (event.canceled) return;

        const { source } = event.operation;
        if (!isSortable(source)) return;

        const { initialIndex, index } = source;
        if (initialIndex === index) return;

        const nextTodos = [...todos];
        const [moved] = nextTodos.splice(initialIndex, 1);
        if (!moved) return;

        nextTodos.splice(index, 0, moved);
        onReorder(nextTodos);
        setJustMovedId(moved.id);
      }}
    >
      <ul className="list">
        {todos.length === 0 && <li className="empty-list">No Todos</li>}
        {todos.map((todo, index) => (
          <SortableTodo
            key={todo.id}
            todo={todo}
            index={index}
            isJustMoved={todo.id === justMovedId}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            onEdit={onEdit}
          />
        ))}
      </ul>
      <DragOverlay dropAnimation={{ duration: 160, easing: "ease-out" }}>
        {activeTodo ? (
          <TodoDragGhost
            title={activeTodo.title}
            completed={activeTodo.completed}
          />
        ) : null}
      </DragOverlay>
    </DragDropProvider>
  );
}
