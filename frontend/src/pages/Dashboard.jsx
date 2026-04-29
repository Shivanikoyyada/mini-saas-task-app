import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const toggleTask = async (id) => {
    await API.put(`/tasks/${id}`);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl mb-4">My Tasks</h1>

//       <div className="flex gap-2 mb-4">
//         <input
//           className="border p-2"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//         <button
//           className="bg-green-500 text-white px-4"
//           onClick={addTask}
//         >
//           Add
//         </button>
//       </div>

//       {tasks.map((task) => (
//         <div key={task.id} className="flex justify-between border p-2 mb-2">
//           <span
//             className={task.status === "Completed" ? "line-through" : ""}
//           >
//             {task.title}
//           </span>

//           <div className="flex gap-2">
//             <button onClick={() => toggleTask(task.id)}>✔</button>
//             <button onClick={() => deleteTask(task.id)}>❌</button>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }
return (
  <div className="min-h-screen bg-gray-100 flex justify-center p-6">
    <div className="w-full max-w-lg">
      <h1 className="text-3xl font-bold mb-6 text-center text-indigo-600">
        My Tasks
      </h1>

      {/* Add Task */}
      <div className="flex gap-2 mb-6">
        <input
          className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Enter new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 rounded-lg transition"
          onClick={addTask}
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <div className="bg-white shadow-lg rounded-xl p-4">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center">No tasks yet</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex justify-between items-center p-3 border-b last:border-none"
            >
              <span
                className={`${
                  task.status === "Completed"
                    ? "line-through text-gray-400"
                    : "text-gray-700"
                }`}
              >
                {task.title}
              </span>

              <div className="flex gap-3">
                <button
                  className="text-green-500 hover:scale-110 transition"
                  onClick={() => toggleTask(task.id)}
                >
                  ✔
                </button>
                <button
                  className="text-red-500 hover:scale-110 transition"
                  onClick={() => deleteTask(task.id)}
                >
                  ✖
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
    <button
  className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded"
  onClick={() => {
    localStorage.removeItem("token");
    window.location.href = "/";
  }}
>
  Logout
</button>
  </div>
);
}
export default Dashboard;