import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import Item1 from "./components/item1";
import Item2 from "./components/item2";
import TodoItem from "./components/todoitem";
import "./App.css";
import Todoitems from "./components/TodoItems";
function App() {
  const todoitems = [
    {
      name: "go to college",
      dueDate: "10-12-2025",
    },
    {
      name: "milk lana h",
      dueDate: "10-11-2025",
    },
  ];
  return (
    <center className="todo-containner">
      <AppName />
      <AddTodo />
      {/* <Todoitems TodoItem={todoitems}></Todoitems> */}
      <div className="items">
        <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
        <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
        <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
        <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
      </div>
      );
    </center>
  );
}

export default App;
