import Container from "./shared/components/Container";
import ExampleTodoList from "./todoList/Index";

function App() {
  return (
    <>
      <Container className="max-w-[1200px] p-4">
        <ExampleTodoList />
      </Container>
    </>
  );
}

export default App;
