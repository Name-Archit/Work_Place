import React, { useState } from "react";
import RightPanel from "./rightPanel";

const statusBorder = {
  todo: "border-2 border-green-500",
  "in-progress": "border-2 border-yellow-500",
  done: "border-2 border-red-500",
};

function Tasklist({ tasks = [], onStart, onComplete, onRollback, onDelete }) {
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const sortedTasks = [...tasks].sort(
    (a, b) => Number(a.createdAt) - Number(b.createdAt)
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
        className={`${
          selectedTask ? "w-[60%]" : "w-full"
        } h-full flex flex-col transition-all`}
      >
        <div className="h-[10%] w-full bg-green-400" />
        <div className="h-[90%] w-full bg-white p-4 overflow-y-auto flex flex-col gap-3">
          {sortedTasks.map((task) => {
            const isSelected = task.id === selectedTaskId;
            return (
              <div
                key={task.id}
                onClick={() => setSelectedTaskId(task.id)}
                className={`bg-white p-3 rounded text-black cursor-pointer ${
                  statusBorder[task.status] || "border border-slate-300"
                } ${isSelected ? "ring-2 ring-blue-500" : ""}`}
              >
                <p className="font-bold">{task.title}</p>
                <p>{task.description}</p>
                <p className="text-sm text-slate-600">
                  status: {task.status} | createdAt: {task.createdAt}
                </p>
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
          onComplete={(id) => onComplete?.(id)}
          onRollback={(id) => onRollback?.(id)}
          onDelete={handleDeleteAndClose}
        />
      )}
    </section>
  );
}

export default Tasklist;