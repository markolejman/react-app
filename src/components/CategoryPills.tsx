import type { Category } from "../types/todo";
import { CloseIcon, PlusIcon } from "./icons";

type CategoryPillsProps = {
  categories: Category[];
  activeCategoryId: string | null;
  canDeleteCategory: boolean;
  onSelect: (id: string) => void;
  onAddClick: () => void;
  onRequestDelete: (id: string) => void;
};

export function CategoryPills({
  categories,
  activeCategoryId,
  canDeleteCategory,
  onSelect,
  onAddClick,
  onRequestDelete,
}: CategoryPillsProps) {
  return (
    <div className="category-pills" role="tablist" aria-label="Categories">
      {categories.map((category) => {
        const isActive = category.id === activeCategoryId;

        return (
          <div
            key={category.id}
            className={`category-pill-wrap${isActive ? " is-active" : ""}`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`category-pill${isActive ? " is-active" : ""}`}
              onClick={() => onSelect(category.id)}
            >
              {category.name}
            </button>
            {isActive && canDeleteCategory && (
              <button
                type="button"
                className="category-pill-delete"
                aria-label={`Delete category ${category.name}`}
                onClick={() => onRequestDelete(category.id)}
              >
                <CloseIcon />
              </button>
            )}
          </div>
        );
      })}

      <button
        type="button"
        className="category-pill category-pill-add"
        onClick={onAddClick}
        aria-label="Add category"
      >
        <PlusIcon />
      </button>
    </div>
  );
}
