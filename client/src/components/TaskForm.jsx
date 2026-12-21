import { useState } from 'react';

export default function TaskForm({ onCreated }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!title.trim()) {
            setError('Введите заголовок');
            return;
        }
        try {
            await onCreated({ title, description });
            setTitle('');
            setDescription('');
        } catch {
            setError('Не удалось создать задачу');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <h3>Новая задача</h3>
            <div>
                <input
                    type="text"
                    placeholder="Заголовок"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ width: '300px', marginRight: '10px' }}
                />
            </div>
            <div style={{ marginTop: '10px' }}>
                <input
                    type="text"
                    placeholder="Описание"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={{ width: '300px', marginRight: '10px' }}
                />
                <button type="submit">Добавить</button>
            </div>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
    );
}