function RightPanel({
  task,
  onClose,
  onStart,
  onEnd,
  onRollback,
  onDelete,
}) {
  if (!task) return null;

  const handleDeleteClick = () => {
    const confirmed = window.confirm(
      `Delete "${task.title}"? This will remove it from the server.`
    );
    if (confirmed) {
      onDelete?.(task.id);
    }
  };

  const updateStatus = (id, nextStatus) => {
  setTaskList((prev) =>
    prev.map((task) => (task.id === id ? { ...task, status: nextStatus } : task))
  );
};

const handleStart = (id) => updateStatus(id, "in-progress");
const handleEnd = (id) => updateStatus(id, "done");

const handleRollback = (id) => {
  setTaskList((prev) =>
    prev.map((task) => {
      if (task.id !== id) return task;
      if (task.status === "done") return { ...task, status: "in-progress" };
      if (task.status === "in-progress") return { ...task, status: "todo" };
      return task;
    })
  );
};

const handleDelete = (id) => {
  setTaskList((prev) => prev.filter((task) => task.id !== id));
};

  return (
    <aside className="w-[40%] h-full border-l border-slate-300 bg-white p-5 flex flex-col gap-4 text-black overflow-y-auto">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-block text-xs font-semibold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700 mb-1">
            {task.status}
          </span>
          <h2 className="text-xl font-bold">{task.title}</h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 border border-slate-300 rounded text-sm hover:bg-slate-100 cursor-pointer"
        >
          Close
        </button>
      </div>

      <p className="text-sm text-slate-600">Created at: {task.createdAt}</p>

      <div className="border-t border-slate-200 pt-3">
        <p className="text-sm leading-relaxed text-slate-800">
          {task.description}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-slate-200 flex flex-wrap gap-2">
        {task.status === "todo" && (
          <>
            <button
              type="button"
              onClick={() => onStart?.(task.id)}
              className="px-3 py-2 rounded bg-yellow-400 text-black font-medium hover:bg-yellow-500 cursor-pointer"
            >
              Start
            </button>
            <button
              type="button"
              onClick={() => onEnd?.(task.id)}
              className="px-3 py-2 rounded bg-red-600 text-white font-medium hover:bg-red-700 cursor-pointer"
            >
              End
            </button>
          </>
        )}

        {task.status === "in-progress" && (
          <>
            <button
              type="button"
              onClick={() => onEnd?.(task.id)}
              className="px-3 py-2 rounded bg-red-600 text-white font-medium hover:bg-red-700 cursor-pointer"
            >
              End
            </button>
            <button
              type="button"
              onClick={() => onRollback?.(task.id)}
              className="px-3 py-2 rounded bg-green-600 text-white font-medium hover:bg-green-700 cursor-pointer"
            >
              Rollback
            </button>
          </>
        )}

        {task.status === "done" && (
          <>
            <button
              type="button"
              onClick={() => onRollback?.(task.id)}
              className="px-3 py-2 rounded bg-yellow-400 text-black font-medium hover:bg-yellow-500 cursor-pointer"
            >
              Rollback
            </button>
            <button
              type="button"
              onClick={handleDeleteClick}
              className="px-3 py-2 rounded border border-red-600 text-red-600 font-medium hover:bg-red-50 cursor-pointer"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </aside>
  );
}

export default RightPanel;