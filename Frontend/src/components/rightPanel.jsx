import { useEffect, useState } from "react";

function RightPanel({
  task,
  onClose,
  onStart,
  onEnd,
  onRollback,
  onDelete,
}) {
  const [renderedTask, setRenderedTask] = useState(task);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!task) {
      setIsVisible(false);
      return;
    }

    setRenderedTask(task);
    setIsVisible(false);

    let raf1 = 0;
    let raf2 = 0;

    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [task]);

  const handleTransitionEnd = (e) => {
    if (e.target === e.currentTarget && !task) {
      setRenderedTask(null);
    }
  };

  if (!renderedTask) return null;

  const handleDeleteClick = () => {
    const confirmed = window.confirm(
      `Delete "${renderedTask.title}"? This will remove it from the server.`
    );
    if (confirmed) {
      onDelete?.(renderedTask.id);
    }
  };

  return (
    <div
      onTransitionEnd={handleTransitionEnd}
      style={{
        transition: "width 600ms ease, opacity 600ms ease",
      }}
      className={`shrink-0 overflow-hidden motion-reduce:transition-none ${
        isVisible ? "w-[40%] opacity-100" : "w-0 opacity-0"
      }`}
    >
      <aside className="h-full w-full min-w-[320px] border-l border-slate-300 bg-white p-5 flex flex-col text-black overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-block text-xs font-semibold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700 mb-1">
              {renderedTask.status}
            </span>
            <h2 className="text-xl font-bold">{renderedTask.title}</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 border border-slate-300 rounded text-sm hover:bg-slate-100 cursor-pointer"
          >
            Close
          </button>
        </div>

        <p className="text-sm text-slate-600 mt-2">
          Created at: {renderedTask.createdAt}
        </p>

        <div className="border-t border-slate-200 pt-3 mt-3">
          <p className="text-sm leading-relaxed text-slate-800">
            {renderedTask.description}
          </p>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-200 flex flex-wrap gap-2">
          {renderedTask.status === "todo" && (
            <>
              <button
                type="button"
                onClick={() => onStart?.(renderedTask.id)}
                className="px-3 py-2 rounded bg-yellow-400 text-black font-medium hover:bg-yellow-500 cursor-pointer"
              >
                Start
              </button>
              <button
                type="button"
                onClick={() => onEnd?.(renderedTask.id)}
                className="px-3 py-2 rounded bg-red-600 text-white font-medium hover:bg-red-700 cursor-pointer"
              >
                End
              </button>
            </>
          )}

          {renderedTask.status === "in-progress" && (
            <>
              <button
                type="button"
                onClick={() => onEnd?.(renderedTask.id)}
                className="px-3 py-2 rounded bg-red-600 text-white font-medium hover:bg-red-700 cursor-pointer"
              >
                End
              </button>
              <button
                type="button"
                onClick={() => onRollback?.(renderedTask.id)}
                className="px-3 py-2 rounded bg-green-600 text-white font-medium hover:bg-green-700 cursor-pointer"
              >
                Rollback
              </button>
            </>
          )}

          {renderedTask.status === "done" && (
            <>
              <button
                type="button"
                onClick={() => onRollback?.(renderedTask.id)}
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
    </div>
  );
}

export default RightPanel;