import type { AppData, Category, Todo } from "../types/todo";

const STORAGE_KEY = "TODO_APP_DATA";
const LEGACY_STORAGE_KEY = "ITEMS";
export const DEFAULT_CATEGORY_NAME = "General";

function isCategory(value: unknown): value is Category {
  if (!value || typeof value !== "object") return false;
  const category = value as Partial<Category>;
  return category.id != null && typeof category.name === "string";
}

function isTodo(value: unknown): value is Todo {
  if (!value || typeof value !== "object") return false;
  const todo = value as Partial<Todo>;
  return (
    todo.id != null &&
    typeof todo.title === "string" &&
    typeof todo.completed === "boolean" &&
    typeof todo.categoryId === "string"
  );
}

function createDefaultCategory(): Category {
  return { id: crypto.randomUUID(), name: DEFAULT_CATEGORY_NAME };
}

function createEmptyData(): AppData {
  const category = createDefaultCategory();
  return {
    categories: [category],
    todos: [],
    activeCategoryId: category.id,
  };
}

function normalizeData(data: AppData): AppData {
  const categories = data.categories.filter(isCategory).map((category) => ({
    id: String(category.id),
    name: category.name.trim() || DEFAULT_CATEGORY_NAME,
  }));

  if (categories.length === 0) {
    return createEmptyData();
  }

  const categoryIds = new Set(categories.map((category) => category.id));
  const fallbackCategory = categories[0];
  if (!fallbackCategory) {
    return createEmptyData();
  }
  const fallbackCategoryId = fallbackCategory.id;

  const todos = data.todos.filter(isTodo).map((todo) => ({
    id: String(todo.id),
    title: todo.title,
    completed: todo.completed,
    categoryId: categoryIds.has(todo.categoryId)
      ? todo.categoryId
      : fallbackCategoryId,
  }));

  const activeCategoryId =
    data.activeCategoryId && categoryIds.has(data.activeCategoryId)
      ? data.activeCategoryId
      : fallbackCategoryId;

  return { categories, todos, activeCategoryId };
}

function loadLegacyTodos(): AppData | null {
  try {
    const raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    const category = createDefaultCategory();
    const todos: Todo[] = parsed
      .filter((value) => {
        if (!value || typeof value !== "object") return false;
        const todo = value as Partial<Todo>;
        return (
          todo.id != null &&
          typeof todo.title === "string" &&
          typeof todo.completed === "boolean"
        );
      })
      .map((value) => {
        const todo = value as Partial<Todo>;
        return {
          id: String(todo.id),
          title: todo.title as string,
          completed: todo.completed as boolean,
          categoryId: category.id,
        };
      });

    return {
      categories: [category],
      todos,
      activeCategoryId: category.id,
    };
  } catch {
    return null;
  }
}

export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const data = parsed as Partial<AppData>;
        return normalizeData({
          categories: Array.isArray(data.categories) ? data.categories : [],
          todos: Array.isArray(data.todos) ? data.todos : [],
          activeCategoryId:
            typeof data.activeCategoryId === "string"
              ? data.activeCategoryId
              : null,
        });
      }
    }

    const legacy = loadLegacyTodos();
    if (legacy) {
      saveAppData(legacy);
      return legacy;
    }

    return createEmptyData();
  } catch {
    return createEmptyData();
  }
}

export function saveAppData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeData(data)));
  } catch {
    // Ignore quota or private-mode write failures so the UI keeps working.
  }
}
