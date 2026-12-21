import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskTable from './components/TaskTable';
import { getTasks, createTask, updateTask, deleteTask } from './api/tasks';

export default function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadTasks = async () => {
        try {
            const res = await getTasks();
            setTasks(res.data);
            setError('');
        } catch {
            setError('Не удалось загрузить задачи');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const res = await getTasks();
                if (!cancelled) {
                    setTasks(res.data);
                    setError('');
                }
            } catch {
                if (!cancelled) setError('Не удалось загрузить задачи');
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => { cancelled = true; };
    }, []);

    const handleCreated = async (data) => {
        await createTask(data);
        await loadTasks();
    };

    const handleStatusChange = async (id, status) => {
        await updateTask(id, status);
        await loadTasks();
    };

    const handleDelete = async (id) => {
        await deleteTask(id);
        await loadTasks();
    };

    return (
        <div style={{ maxWidth: '900px', margin: '30px auto', fontFamily: 'sans-serif' }}>
            <h1>Task Manager</h1>
            <TaskForm onCreated={handleCreated} />
            {loading && <p>Загрузка...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!loading && (
                <TaskTable tasks={tasks} onStatusChange={handleStatusChange} onDelete={handleDelete} />
            )}
        </div>
    );
}