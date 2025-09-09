import React from "react";
import TodoItem from "./todoitem";

const Todoitems = ({ TodoItem }) => {
  return (
    <div className="items">
      <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
      <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
      <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
      <TodoItem TodoName="arzaul" TodoDate="67"></TodoItem>
    </div>
  );
};
export default Todoitems;
