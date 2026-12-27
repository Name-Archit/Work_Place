function rightPanel({ task, onClose, onStart, onComplete, onRollback, onDelete }) {
  if (!task) return null;

  return (
    <aside className="w-[40%] border-l border-slate-300 bg-white p-4 flex flex-col gap-4 text-black">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-bold">{task.title}</h2>
        <button onClick={onClose} className="px-2 py-1 border rounded">
          Close
        </button>
      </div>

      <p className="text-sm text-slate-600">
        Status: {task.status} | Created: {task.createdAt}
      </p>
      <p className="text-sm">{task.description}</p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {task.status === "todo" && (
          <button onClick={() => onStart(task.id)} className="px-3 py-1.5 bg-yellow-400 rounded">
            Start
          </button>
        )}

        {task.status !== "done" && (
          <button onClick={() => onComplete(task.id)} className="px-3 py-1.5 bg-red-500 text-white rounded">
            Done
          </button>
        )}

        {task.status === "done" && (
          <button onClick={() => onRollback(task.id)} className="px-3 py-1.5 bg-green-600 text-white rounded">
            Rollback
          </button>
        )}

        <button onClick={() => onDelete(task.id)} className="px-3 py-1.5 border border-red-500 text-red-600 rounded">
          Delete
        </button>
      </div>
    </aside>
  );
}

export default rightPanel;