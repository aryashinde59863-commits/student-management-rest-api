const db = require('../config/db');

// 1. Navin student register karne (CREATE - POST)
exports.registerStudent = (req, res) => {
    const { name, email, course, age } = req.body;

    if (!name || !email || !course || !age) {
        return res.status(400).json({ message: 'Please provide all fields: name, email, course, age' });
    }

    const sql = 'INSERT INTO students (name, email, course, age) VALUES (?, ?, ?, ?)';
    db.run(sql, [name, email, course, age], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            message: 'Student registered successfully!',
            studentId: this.lastID
        });
    });
};

// 2. Saglya students chi list baghne (READ ALL - GET)
exports.getAllStudents = (req, res) => {
    db.all('SELECT * FROM students', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(rows);
    });
};

// 3. Eka specific student chi mahiti ID ne baghne (READ ONE - GET)
exports.getStudentById = (req, res) => {
    db.get('SELECT * FROM students WHERE id = ?', [req.params.id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(row);
    });
};

// 4. Student chi mahiti update karne (UPDATE - PUT)
exports.updateStudent = (req, res) => {
    const { name, email, course, age } = req.body;
    const sql = 'UPDATE students SET name = ?, email = ?, course = ?, age = ? WHERE id = ?';

    db.run(sql, [name, email, course, age, req.params.id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student updated successfully!' });
    });
};

// 5. Student cha record delete karne (DELETE - DELETE)
exports.deleteStudent = (req, res) => {
    db.run('DELETE FROM students WHERE id = ?', [req.params.id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student deleted successfully!' });
    });
};