const Video = require('../models/Video');
const Menu = require('../models/Menu');
const fs = require('fs');
const path = require('path');

exports.getAllVideos = async (req, res) => {
  try {
    const videos = await Video.findAll({ include: [Menu] });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data', error: error.message });
  }
};

exports.getVideosByMenu = async (req, res) => {
  try {
    const { menuId } = req.params;
    const videos = await Video.findAll({ where: { MenuId: menuId } });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data menu', error: error.message });
  }
};

exports.createVideo = async (req, res) => {
  try {
    const { title, menuId } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Pilih file terlebih dahulu!' });

    const isVideo = req.file.mimetype.startsWith('video/');
    const fileType = isVideo ? 'video' : 'image';

    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

    const newVideo = await Video.create({ 
      title, 
      thumbnail: fileUrl, 
      type: fileType,
      MenuId: menuId 
    });

    res.status(201).json(newVideo);
  } catch (error) {
    console.error("Backend Upload Error:", error);
    res.status(400).json({ message: 'Gagal upload', error: error.message });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Mencoba menghapus ID:", id);

    const video = await Video.findByPk(id);
    if (!video) {
      return res.status(404).json({ message: 'Data tidak ditemukan di database' });
    }

    // Hapus file fisik dengan aman
    if (video.thumbnail) {
      try {
        const fileName = video.thumbnail.split('/').pop();
        const filePath = path.join(__dirname, '../../uploads', fileName);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
          console.log("File fisik berhasil dihapus:", fileName);
        }
      } catch (fileErr) {
        console.warn("Gagal menghapus file fisik (mungkin sudah hilang):", fileErr.message);
      }
    }

    await video.destroy();
    res.json({ message: 'Berhasil dihapus' });
  } catch (error) {
    console.error("Backend Delete Error:", error);
    res.status(500).json({ message: 'Gagal hapus data', error: error.message });
  }
};
