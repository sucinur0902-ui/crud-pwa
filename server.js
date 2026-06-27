const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/tasks', (req, res) => {
    db.query('SELECT * FROM tasks', (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.post('/tasks', (req, res) => {
    const { title } = req.body;

    db.query(
        'INSERT INTO tasks(title, status) VALUES (?, ?)',
        [title, 'Belum Selesai'],
        (err) => {
            if (err) throw err;
            res.json({ message: 'Task berhasil ditambah' });
        }
    );
});

app.delete('/tasks/:id', (req, res) => {
    db.query(
        'DELETE FROM tasks WHERE id=?',
        [req.params.id],
        (err) => {
            if (err) throw err;
            res.json({ message: 'Task berhasil dihapus' });
        }
    );
});

app.put('/tasks/update/:id', (req, res) => {

    db.query(
        'UPDATE tasks SET status=? WHERE id=?',
        ['Selesai', req.params.id],
        (err) => {

            if (err) throw err;

            res.json({
                message: 'Task selesai'
            });

        }
    );

});

app.listen(3000, () => {
    console.log('Server running di port 3000');
});