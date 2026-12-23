export type Category = {
  id: string;
  name: string;
};

export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  categoryId: string;
};

export type AppData = {
  categories: Category[];
  todos: Todo[];
  activeCategoryId: string | null;
};
