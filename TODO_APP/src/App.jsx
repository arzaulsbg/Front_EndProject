import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import Item1 from "./components/item1";
import Item2 from "./components/item2";
import "./App.css";
function App() {
  return (
    <center className="todo-containner">
      {/* <h1>
        <b>Todo App</b>
      </h1> */}
      <AppName />

      {/* <div class="container text-center">
        <div class="row">
          <div class="col-6">
            <input type="text" name="" id="" placeholder="Enter todo here" />
          </div>
          <div class="col-4">
            <input type="date" name="" id="" />
          </div>
          <div class="col-2">
            <button type="button" class="btn btn-success">
              ADD
            </button>
          </div>
        </div>
      </div> */}
      <AddTodo />
      {/* for data */}
      {/* <div class="container text-center">
        <div class="row">
          <div class="col-6">Milk lana h</div>
          <div class="col-4">12-09-2025</div>
          <div class="col-2">
            <button type="button" class="btn btn-danger">
              Delete
            </button>
          </div>
        </div>
      </div> */}

      {/* <div class="container text-center">
        <div class="row">
          <div class="col-6">News padna h</div>
          <div class="col-4">12-09-2025</div>
          <div class="col-2">
            <button type="button" class="btn btn-danger">
              Delete
            </button>
          </div>
        </div>
      </div> */}

      <div className="items">
        <Item1 />
        <Item2 />
      </div>
    </center>
  );
}

export default App;
