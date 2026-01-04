const express = require('express');
const mongoose = require('mongoose');
const Student = require('./models/student');

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log(err));

// Test route
app.get('/', (req, res) => {
    res.send('Student Record Management System with MongoDB');
});

// ✅ CREATE API — MUST BE HERE
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({
            message: 'Student added successfully',
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error adding student',
            error: error.message
        });
    }
});
// READ: Get all students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: 'Error fetching students',
            error: error.message
        });
    }
});
// UPDATE: Update student details by studentId
app.put('/students/:studentId', async (req, res) => {
    try {
        const updatedStudent = await Student.findOneAndUpdate(
            { studentId: req.params.studentId },
            req.body,
            { new: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully',
            data: updatedStudent
        });
    } catch (error) {
        res.status(400).json({
            message: 'Error updating student',
            error: error.message
        });
    }
});
// DELETE: Remove student by studentId
app.delete('/students/:studentId', async (req, res) => {
    try {
        const deletedStudent = await Student.findOneAndDelete({
            studentId: req.params.studentId
        });

        if (!deletedStudent) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error deleting student',
            error: error.message
        });
    }
});

// ❗ ALWAYS AT THE BOTTOM
app.listen(3000, () => {
    console.log('Server started on port 3000');
});