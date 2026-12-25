import { useEffect, useMemo, useState } from "react";
import { loadAppData, saveAppData } from "../lib/todo-storage";
import type { Category, Todo } from "../types/todo";

export function useTodos() {
  const [data] = useState(() => loadAppData());
  const [categories, setCategories] = useState<Category[]>(data.categories);
  const [todos, setTodos] = useState<Todo[]>(data.todos);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(
    data.activeCategoryId
  );

  useEffect(() => {
    saveAppData({ categories, todos, activeCategoryId });
  }, [categories, todos, activeCategoryId]);

  const activeCategory = useMemo(
    () => categories.find((category) => category.id === activeCategoryId) ?? null,
    [categories, activeCategoryId]
  );

  const activeTodos = useMemo(
    () => todos.filter((todo) => todo.categoryId === activeCategoryId),
    [todos, activeCategoryId]
  );

  const addCategory = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    const category: Category = {
      id: crypto.randomUUID(),
      name: trimmed,
    };

    setCategories((prev) => [...prev, category]);
    setActiveCategoryId(category.id);
  };

  const renameCategory = (id: string, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    setCategories((prev) =>
      prev.map((category) =>
        category.id === id ? { ...category, name: trimmed } : category
      )
    );
  };

  const deleteCategory = (id: string) => {
    if (categories.length <= 1) return;

    const nextCategories = categories.filter((category) => category.id !== id);
    setCategories(nextCategories);
    setTodos((prev) => prev.filter((todo) => todo.categoryId !== id));
    setActiveCategoryId((current) =>
      current === id ? nextCategories[0]?.id ?? null : current
    );
  };

  const reorderCategories = (nextCategories: Category[]) => {
    setCategories(nextCategories);
  };

  const setActiveCategory = (id: string) => {
    setActiveCategoryId(id);
  };

  const addTodo = (title: string) => {
    if (!activeCategoryId) return;

    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title,
        completed: false,
        categoryId: activeCategoryId,
      },
    ]);
  };

  const toggleTodo = (id: string, completed: boolean) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed } : todo))
    );
  };

  const updateTodo = (id: string, title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, title: trimmed } : todo))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const reorderTodos = (nextActiveTodos: Todo[]) => {
    if (!activeCategoryId) return;

    setTodos((prev) => {
      const result: Todo[] = [];
      let activeIndex = 0;

      for (const todo of prev) {
        if (todo.categoryId === activeCategoryId) {
          const next = nextActiveTodos[activeIndex];
          if (next) {
            result.push(next);
            activeIndex += 1;
          }
        } else {
          result.push(todo);
        }
      }

      while (activeIndex < nextActiveTodos.length) {
        const next = nextActiveTodos[activeIndex];
        if (next) result.push(next);
        activeIndex += 1;
      }

      return result;
    });
  };

  const countTodosInCategory = (categoryId: string) =>
    todos.filter((todo) => todo.categoryId === categoryId).length;

  return {
    categories,
    activeCategory,
    activeCategoryId,
    activeTodos,
    canDeleteCategory: categories.length > 1,
    addCategory,
    renameCategory,
    deleteCategory,
    reorderCategories,
    setActiveCategory,
    addTodo,
    toggleTodo,
    updateTodo,
    deleteTodo,
    reorderTodos,
    countTodosInCategory,
  };
}
