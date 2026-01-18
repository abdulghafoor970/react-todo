import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todo, setTodo] = useState([]);

  const addTodo = (event) => {
    event.preventDefault();
    if (!title || !description) return;

    setTodo([...todo, { title, description }]);
    setTitle("");
    setDescription("");
  };

  const deleteTodo = (index) => {
    const newTodo = todo.filter((_, i) => i !== index);
    setTodo(newTodo);
  };

  const editTodo = (index) => {
    const updatedTitle = prompt(
      "Enter updated title",
      todo[index].title
    );
    if (updatedTitle === null) return;

    const newTodo = [...todo];
    newTodo[index] = {
      ...newTodo[index],
      title: updatedTitle,
    };
    setTodo(newTodo);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6">
        
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          📝 Todo List
        </h1>

        {/* Form */}
        <form onSubmit={addTodo} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-lg transition"
          >
            Add Todo
          </button>
        </form>

        {/* Todo List */}
        <div className="mt-6 space-y-4">
          {todo.length > 0 ? (
            todo.map((item, index) => (
              <div
                key={index}
                className="p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-lg shadow-sm"
              >
                <h3 className="font-semibold text-indigo-700">
                  Todo #{index + 1}
                </h3>

                <p className="text-gray-700">
                  <span className="font-medium">Title:</span> {item.title}
                </p>

                <p className="text-gray-600">
                  <span className="font-medium">Desc:</span> {item.description}
                </p>

                <div className="mt-3 flex gap-3">
                  <button
                    onClick={() => editTodo(index)}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded-md transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTodo(index)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 mt-6">
              No todo found...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;