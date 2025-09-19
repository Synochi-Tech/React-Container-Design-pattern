import type { Todo } from "../types";

interface IToListItemProps {
  todoItem: Todo;
  onChange: (id: number, completed: boolean) => void;
}

const TodoListItem: React.FC<IToListItemProps> = ({
  todoItem,
  onChange,
}) => {
  const { id, todo, completed } = todoItem;
  return (
    <div
      className="flex items-center mb-2"
      
    >
      <div className="pr-2">
        <input
          type="checkbox"
          checked={completed}
          id={`todo-${id}`}
          onChange={() => onChange(id, !completed)}
        />
      </div>
      <label
        htmlFor={`todo-${id}`}
        className="cursor-pointer"
      >
        {todo}
      </label>
    </div>
  );
};

export default TodoListItem;
