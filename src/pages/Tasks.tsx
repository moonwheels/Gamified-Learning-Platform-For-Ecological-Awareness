import { useState } from "react";

type Role = "student" | "teacher";

type Task = {
  id: number;
  title: string;
  submitted: boolean;
  approved: boolean;
  remark: string;
};

function Tasks() {
  const [role, setRole] = useState<Role>("student");

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Plant a tree in your neighborhood 🌳",
      submitted: false,
      approved: false,
      remark: ""
    },
    {
      id: 2,
      title: "Avoid plastic for one day ♻️",
      submitted: false,
      approved: false,
      remark: ""
    }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState("");

  const submitTask = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, submitted: true }
          : task
      )
    );
  };

  const approveTask = (id: number, remark: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, approved: true, remark }
          : task
      )
    );
  };

  const assignTask = () => {
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle,
      submitted: false,
      approved: false,
      remark: ""
    };

    setTasks(prev => [...prev, newTask]);
    setNewTaskTitle("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "linear-gradient(135deg, #A8E6CF, #56C596)",
        fontFamily: "sans-serif"
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
        🌿 Eco Missions
      </h1>

      <button
        onClick={() =>
          setRole(role === "student" ? "teacher" : "student")
        }
        style={{
          marginBottom: "30px",
          padding: "10px 20px",
          borderRadius: "20px",
          border: "none",
          background: "#FFB703",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        Switch to {role === "student" ? "Teacher" : "Student"}
      </button>

      {role === "teacher" && (
        <div style={{ marginBottom: "30px" }}>
          <input
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Create new eco mission..."
            style={{
              padding: "12px",
              borderRadius: "20px",
              border: "none",
              width: "250px",
              marginRight: "10px"
            }}
          />
          <button
            onClick={assignTask}
            style={{
              padding: "12px 20px",
              borderRadius: "20px",
              border: "none",
              background: "#06D6A0",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Assign
          </button>
        </div>
      )}

      {tasks.map(task => (
        <div
          key={task.id}
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "20px",
            marginBottom: "20px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            transition: "0.3s ease",
          }}
        >
          <h3 style={{ fontSize: "20px" }}>{task.title}</h3>

          {role === "student" && (
            <>
              {!task.submitted && (
                <button
                  onClick={() => submitTask(task.id)}
                  style={{
                    marginTop: "10px",
                    padding: "10px 18px",
                    borderRadius: "20px",
                    border: "none",
                    background: "#06D6A0",
                    fontWeight: "bold",
                    cursor: "pointer"
                  }}
                >
                  🚀 Submit
                </button>
              )}

              {task.submitted && !task.approved && (
                <p style={{ marginTop: "10px", color: "#FFB703" }}>
                  ⏳ Waiting for teacher review...
                </p>
              )}

              {task.approved && (
                <>
                  <p style={{ color: "#06D6A0", fontWeight: "bold" }}>
                    ✅ Approved!
                  </p>
                  <p>📝 Remark: {task.remark}</p>
                </>
              )}
            </>
          )}

          {role === "teacher" && task.submitted && !task.approved && (
            <div style={{ marginTop: "10px" }}>
              <input
                placeholder="Add remark..."
                onBlur={(e) =>
                  approveTask(task.id, e.target.value)
                }
                style={{
                  padding: "8px",
                  borderRadius: "20px",
                  border: "1px solid #ccc",
                  marginRight: "10px"
                }}
              />
              <span style={{ fontSize: "14px" }}>
                Type remark & click outside to approve
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Tasks;
