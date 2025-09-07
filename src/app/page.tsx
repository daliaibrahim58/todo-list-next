import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

export default function Home() {
  return (
    <div>
      <main>
        <AddTodo />
        <TodoList />
      </main>
      <footer></footer>
    </div>
  );
}
