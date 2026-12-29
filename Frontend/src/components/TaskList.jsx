import { useState } from "react";
import RightPanel from "./rightPanel";

const statusDot = {
  "todo": "bg-green-500",
  "in-progress": "bg-yellow-400",
  "done": "bg-red-500",
};

function Tasklist({ tasks = [], onStart, onEnd, onRollback, onDelete }) {
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const sortedTasks = [...tasks].sort(
    (a, b) => Number(a.createdAt) - Number(b.createdAt),
  );

  const selectedTask =
    sortedTasks.find((task) => task.id === selectedTaskId) || null;

  const handleDeleteAndClose = (taskId) => {
    onDelete?.(taskId);
    if (taskId === selectedTaskId) {
      setSelectedTaskId(null);
    }
  };

  return (
    <section className="parentSection h-screen w-full flex flex-row overflow-hidden">
      {/* Left 100% -> 60% column */}
      <div
        className={`${selectedTask ? "w-[65%]" : "w-full"} h-full flex flex-col transition-all`}
      >
        <div className="h-[10%] w-full bg-green-400" />
        <div className="h-[90%] w-full bg-black p-4 overflow-y-auto flex flex-col gap-3">
          {sortedTasks.map((task) => {
            const isSelected = task.id === selectedTaskId;
            return (
              <div
                key={task.id}
                onClick={() => setSelectedTaskId(task.id)}
                className={`bg-white p-3 rounded text-black cursor-pointer border border-slate-200 flex items-start justify-between gap-3 ${
                  isSelected ? "ring-2 ring-blue-500" : ""
                }`}
              >
                <div>
                  <p className="font-bold">{task.title}</p>                  
                  <p className="text-sm text-slate-600">
                    createdAt: {task.createdAt}
                  </p>
                </div>

                <span
                  aria-label={`status: ${task.status}`}
                  title={task.status}
                  className={`w-6 h-6 rounded-full shrink-0 mt-5.5 ${
                    statusDot[task.status] || "bg-slate-400"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Right 40% detail panel */}
      {selectedTask && (
        <RightPanel
          task={selectedTask}
          onClose={() => setSelectedTaskId(null)}
          onStart={(id) => onStart?.(id)}
          onEnd={(id) => onEnd?.(id)}
          onRollback={(id) => onRollback?.(id)}
          onDelete={handleDeleteAndClose}
        />
      )}
    </section>
  );
}

export default Tasklist;
