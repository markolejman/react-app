import { useState, type FormEvent, type ReactNode } from "react";

type NewTodoFormProps = {
  onSubmit: (title: string) => void;
  aboveInput?: ReactNode;
};

export function NewTodoForm({ onSubmit, aboveInput }: NewTodoFormProps) {
  const [newItem, setNewItem] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newItem.trim();
    if (!title) return;

    onSubmit(title);
    setNewItem("");
  };

  return (
    <form onSubmit={handleSubmit} className="new-item-form">
      {aboveInput}
      <div className="form-row">
        <label htmlFor="item" className="visually-hidden">
          New Item
        </label>
        <input
          value={newItem}
          onChange={(event) => setNewItem(event.target.value)}
          type="text"
          id="item"
          autoComplete="off"
          placeholder="What is your next task?"
        />
      </div>
      <button className="btn" type="submit">
        Add
      </button>
    </form>
  );
}
