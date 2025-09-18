import express from 'express';
const router = express.Router();

// GET all students
router.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Get all students'
    });
});

// POST new student
router.post('/', (req, res) => {
    res.json({
        success: true,
        message: 'Create new student'
    });
});

export default router;