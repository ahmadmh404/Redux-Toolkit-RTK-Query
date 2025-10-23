import { useState } from "react";

import { useAppSelector, useAppDispatch } from "../hooks/store";
import {
  addTodo,
  editTodo,
  deleteTodo,
  Todo,
} from "../features/todos/todo-slice";

export function TodoList() {
  const [todo, setTodo] = useState("");
  const todos = useAppSelector((state) => state.todos.todos);
  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (todo.trim() === "") return;

    const newTodo: Todo = {
      id: Math.random(),
      title: todo,
      completed: false,
    };

    dispatch(addTodo(newTodo));

    setTodo("");
  };

  return (
    <div className="min-2-4xl mx-auto space-y-5">
      {/* New Todo Form */}
      <form onSubmit={handleSubmit} className="flex gap-x-2">
        <input
          type="text"
          placeholder="write todo.."
          className="px-4 py-1.5 border "
          value={todo}
          onChange={(e) => setTodo(e.target.value ?? "")}
        />

        <button
          type="submit"
          className="py-2 px-4 border text-white bg-gray-900 rounded-md"
        >
          Add Todo
        </button>
      </form>

      <div className="w-full h-0.5 bg-gray-300" />

      {/* Todo List */}
      {todos.length === 0 ? (
        <p className="text-center text-gray-700">No todos</p>
      ) : (
        todos.map((todo) => <TOdoItem key={todo.id} todo={todo} />)
      )}
    </div>
  );
}

function TOdoItem({ todo }: { todo: Todo }) {
  const dispatch = useAppDispatch();

  return (
    <div className="flex justify-between gap-3">
      <div className="flex items-center gap-x-2">
        <input
          type="checkbox"
          name="completed"
          checked={todo.completed}
          onChange={(e) =>
            dispatch(editTodo({ id: todo.id, completed: e.target.checked }))
          }
        />
        <p className="text-lg font-semibold">{todo.title}</p>
      </div>

      <button
        type="button"
        onClick={() => dispatch(deleteTodo(todo.id))}
        className="underline text-red-500 hover:text-red-600"
      >
        delete
      </button>
    </div>
  );
}
