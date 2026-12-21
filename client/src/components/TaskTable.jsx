const STATUSES = ['new', 'in_progress', 'done'];

export default function TaskTable({ tasks, onStatusChange, onDelete }) {
    if (!tasks.length) return <p>Задач пока нет</p>;

    return (
        <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Заголовок</th>
                    <th>Описание</th>
                    <th>Статус</th>
                    <th>Создана</th>
                    <th>Действие</th>
                </tr>
            </thead>
            <tbody>
                {tasks.map((task) => (
                    <tr key={task.task_id}>
                        <td>{task.task_id}</td>
                        <td>{task.task_title}</td>
                        <td>{task.task_description}</td>
                        <td>
                            <select
                                value={task.task_status}
                                onChange={(e) => onStatusChange(task.task_id, e.target.value)}
                            >
                                {STATUSES.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </td>
                        <td>{new Date(task.created_at).toLocaleString()}</td>
                        <td>
                            <button onClick={() => onDelete(task.task_id)}>Удалить</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}