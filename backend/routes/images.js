const express = require('express');
const router = express.Router();
const { uploadAndProcess, getHistory, deleteImage, getStats } = require('../controllers/imageController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', protect, upload.single('image'), uploadAndProcess);
router.get('/history', protect, getHistory);
router.get('/stats', protect, getStats);
router.delete('/:id', protect, deleteImage);

module.exports = router;
