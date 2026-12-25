import { useMemo, useState } from "react";
import { AppFooter } from "./components/AppFooter";
import { CategoryPills } from "./components/CategoryPills";
import { ConfirmModal } from "./components/ConfirmModal";
import { NewCategoryModal } from "./components/NewCategoryModal";
import { PencilIcon } from "./components/icons";
import { NewTodoForm } from "./components/NewTodoForm";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  const {
    categories,
    activeCategory,
    activeCategoryId,
    activeTodos,
    canDeleteCategory,
    addCategory,
    renameCategory,
    deleteCategory,
    setActiveCategory,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    reorderTodos,
    countTodosInCategory,
  } = useTodos();

  const [isNewCategoryOpen, setIsNewCategoryOpen] = useState(false);
  const [isRenameCategoryOpen, setIsRenameCategoryOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [pendingEditId, setPendingEditId] = useState<string | null>(null);

  const pendingCategory = useMemo(
    () => categories.find((category) => category.id === pendingDeleteId) ?? null,
    [categories, pendingDeleteId]
  );

  const pendingTodoCount = pendingDeleteId
    ? countTodosInCategory(pendingDeleteId)
    : 0;

  const pendingEditTodo = useMemo(
    () => activeTodos.find((todo) => todo.id === pendingEditId) ?? null,
    [activeTodos, pendingEditId]
  );

  const modalMessage = pendingCategory
    ? pendingTodoCount === 0
      ? `Are you sure you want to delete "${pendingCategory.name}"? This cannot be undone.`
      : `Are you sure you want to delete "${pendingCategory.name}"? All ${pendingTodoCount} todo${
          pendingTodoCount === 1 ? "" : "s"
        } in this category will also be deleted. This cannot be undone.`
    : "";

  return (
    <>
      <main className="app-container">
        <NewTodoForm
          onSubmit={addTodo}
          aboveInput={
            <CategoryPills
              categories={categories}
              activeCategoryId={activeCategoryId}
              canDeleteCategory={canDeleteCategory}
              onSelect={setActiveCategory}
              onAddClick={() => setIsNewCategoryOpen(true)}
              onRequestDelete={setPendingDeleteId}
            />
          }
        />
        <div className="category-heading">
          <h1 className="header">{activeCategory?.name ?? "General"}</h1>
          {activeCategory && (
            <button
              type="button"
              className="category-rename-btn"
              aria-label={`Rename category ${activeCategory.name}`}
              onClick={() => setIsRenameCategoryOpen(true)}
            >
              <PencilIcon />
            </button>
          )}
        </div>
        <TodoList
          todos={activeTodos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          onEdit={setPendingEditId}
          onReorder={reorderTodos}
        />
      </main>

      <AppFooter />

      <NewCategoryModal
        isOpen={isNewCategoryOpen}
        onClose={() => setIsNewCategoryOpen(false)}
        onSubmit={addCategory}
      />

      <NewCategoryModal
        isOpen={isRenameCategoryOpen}
        onClose={() => setIsRenameCategoryOpen(false)}
        onSubmit={(name) => {
          if (!activeCategoryId) return;
          renameCategory(activeCategoryId, name);
        }}
        title="Rename category"
        message="Enter a new name for this category."
        submitLabel="Save"
        initialName={activeCategory?.name ?? ""}
      />

      <NewCategoryModal
        isOpen={pendingEditTodo !== null}
        onClose={() => setPendingEditId(null)}
        onSubmit={(title) => {
          if (!pendingEditId) return;
          updateTodo(pendingEditId, title);
        }}
        title="Edit todo"
        message="Change the todo text."
        submitLabel="Save"
        initialName={pendingEditTodo?.title ?? ""}
        placeholder="Todo text"
        inputLabel="Todo text"
      />

      <ConfirmModal
        isOpen={pendingCategory !== null}
        title="Delete category?"
        message={modalMessage}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (!pendingDeleteId) return;
          deleteCategory(pendingDeleteId);
          setPendingDeleteId(null);
        }}
      />
    </>
  );
}
