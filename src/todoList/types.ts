export type ITodoResponse = {
  todos: Todo[];
  total: number;
  skip: number;
  limit: number;
};

export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface IRenderConfig {
  todos: Todo[];
  handleTodoChange: (
    id: number,
    completed: boolean
  ) => void;
}