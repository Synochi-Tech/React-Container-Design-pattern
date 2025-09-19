import TodoListContainer from "./components/ListContainer";
import TodoListItem from "./components/ListItem";
import type { IRenderConfig, Todo } from "./types";

const ExampleTodoList = () => {
  return (
    <>
      <h1 className="text-2xl mb-2">Todo List</h1>
      <TodoListContainer
        render={({
          todos,
          handleTodoChange,
        }: IRenderConfig) => {
          return todos.map((todo: Todo) => (
            <TodoListItem
              key={todo.id}
              todoItem={todo}
              onChange={handleTodoChange}
            />
          ));
        }}
      />
    </>
  );
};

export default ExampleTodoList;
