function Tasklist({ tasks = [] }) {
        const sortedTasks = [...tasks].sort(
          (a,b) => Number(a.createdAt) - Number(b.createdAt)
        );
  return (
    <section className="parentSection h-screen w-full flex flex-col">
      <div className="h-[10%] w-full bg-green-400"></div>
      <div className="h-[90%] w-full bg-white p-4 overflow-y-auto flex flex-col gap-3">       
        {sortedTasks.map((task) => (
          <div key={task.createdAt} className="bg-white p-3 rounded text-black">
            <p className="font-bold">{task.title}</p>
            <p>{task.description}</p>
            <p className="text-sm text-slate-600">
              status: {task.status} | createdAt: {task.createdAt}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Tasklist;