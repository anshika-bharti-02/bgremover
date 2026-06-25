const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');
const Image = require('../models/Image');
const User = require('../models/User');

const BASE_URL = process.env.BACKEND_URL || 'http://localhost:5000';

// POST /api/images/upload
const uploadAndProcess = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file provided' });
  }

  const originalUrl = `${BASE_URL}/uploads/${req.file.filename}`;

  // Create image record
  const imageRecord = await Image.create({
    user: req.user._id,
    originalName: req.file.originalname,
    originalUrl,
    fileSize: req.file.size,
    status: 'processing'
  });

  // Respond immediately — processing happens async-style but we await here
  try {
    const formData = new FormData();
    formData.append('image_file', fs.createReadStream(req.file.path));
    formData.append('size', 'auto');

    const response = await axios.post('https://api.remove.bg/v1.0/removebg', formData, {
      headers: {
        'X-Api-Key': process.env.REMOVEBG_API_KEY,
        ...formData.getHeaders()
      },
      responseType: 'arraybuffer',
      timeout: 30000
    });

    // Save processed image
    const processedFilename = `processed-${Date.now()}.png`;
    const processedPath = path.join(__dirname, '../uploads', processedFilename);
    fs.writeFileSync(processedPath, response.data);

    const processedUrl = `${BASE_URL}/uploads/${processedFilename}`;

    // Update record
    await Image.findByIdAndUpdate(imageRecord._id, {
      processedUrl,
      status: 'completed'
    });

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { totalProcessed: 1 }
    });

    res.json({
      message: 'Background removed successfully',
      image: {
        ...imageRecord.toObject(),
        processedUrl,
        status: 'completed'
      }
    });

  } catch (error) {
    let errorMessage = 'Background removal failed';

    if (error.response) {
      if (error.response.status === 402) errorMessage = 'No credits left on Remove.bg API';
      else if (error.response.status === 403) errorMessage = 'Invalid Remove.bg API key';
      else if (error.response.status === 429) errorMessage = 'Rate limit exceeded, try again later';
    }

    await Image.findByIdAndUpdate(imageRecord._id, {
      status: 'failed',
      errorMessage
    });

    res.status(500).json({ message: errorMessage });
  }
};

// GET /api/images/history
const getHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [images, total] = await Promise.all([
      Image.find({ user: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Image.countDocuments({ user: req.user._id })
    ]);

    res.json({
      images,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching history' });
  }
};

// DELETE /api/images/:id
const deleteImage = async (req, res) => {
  try {
    const image = await Image.findOne({ _id: req.params.id, user: req.user._id });
    if (!image) {
      return res.status(404).json({ message: 'Image not found' });
    }

    // Delete files from disk
    const deleteFile = (url) => {
      if (!url) return;
      const filename = url.split('/uploads/')[1];
      if (filename) {
        const filePath = path.join(__dirname, '../uploads', filename);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      }
    };

    deleteFile(image.originalUrl);
    deleteFile(image.processedUrl);

    await Image.findByIdAndDelete(req.params.id);
    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting image' });
  }
};

// GET /api/images/stats
const getStats = async (req, res) => {
  try {
    const [total, completed, failed] = await Promise.all([
      Image.countDocuments({ user: req.user._id }),
      Image.countDocuments({ user: req.user._id, status: 'completed' }),
      Image.countDocuments({ user: req.user._id, status: 'failed' })
    ]);

    res.json({ total, completed, failed });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats' });
  }
};

module.exports = { uploadAndProcess, getHistory, deleteImage, getStats };
