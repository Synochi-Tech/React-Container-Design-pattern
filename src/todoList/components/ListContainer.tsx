import { useEffect, useState } from "react";
import type {
  IRenderConfig,
  ITodoResponse,
  Todo,
} from "../types";
import Spinner from "../../shared/components/Spinner";

interface ITodoListExampleProps {
  render(config?: IRenderConfig): React.ReactNode;
}

const TodoListContainer: React.FC<
  ITodoListExampleProps
> = ({ render }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const fetchTodos = async (): Promise<ITodoResponse> => {
    const response = await fetch(
      "https://dummyjson.com/todos"
    );
    const data = await response.json();
    return data;
  };

  useEffect(() => {
    fetchTodos().then((data) => {
      setTodos(data.todos);
      setLoading(false);
    });
  }, []);

  const handleTodoChange = (
    id: number,
    completed: boolean
  ) => {
    setTodos((prevTodos) => {
      return prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed } : todo
      );
    });
  };
  return (
    <>
      {loading ? (
        <Spinner size="lg" />
      ) : (
        render({ todos, handleTodoChange })
      )}
    </>
  );
};

export default TodoListContainer;
