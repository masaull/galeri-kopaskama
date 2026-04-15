const Menu = require('../models/Menu');

// Mengambil semua menu yang aktif, diurutkan berdasarkan 'order'
exports.getMenus = async (req, res) => {
  try {
    const menus = await Menu.findAll({
      order: [['order', 'ASC']]
    });
    res.json(menus);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil menu', error: error.message });
  }
};

// Menambah menu baru
exports.createMenu = async (req, res) => {
  try {
    const { label, icon, path, order, isActive } = req.body;
    const newMenu = await Menu.create({ label, icon, path, order, isActive });
    res.status(201).json(newMenu);
  } catch (error) {
    res.status(400).json({ message: 'Gagal membuat menu', error: error.message });
  }
};

// Memperbarui menu
exports.updateMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const { label, icon, path, order, isActive } = req.body;
    const menu = await Menu.findByPk(id);
    if (!menu) return res.status(404).json({ message: 'Menu tidak ditemukan' });

    await menu.update({ label, icon, path, order, isActive });
    res.json(menu);
  } catch (error) {
    res.status(400).json({ message: 'Gagal memperbarui menu', error: error.message });
  }
};

// Menghapus menu
exports.deleteMenu = async (req, res) => {
  try {
    const { id } = req.params;
    const menu = await Menu.findByPk(id);
    if (!menu) return res.status(404).json({ message: 'Menu tidak ditemukan' });

    await menu.destroy();
    res.json({ message: 'Menu berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Gagal menghapus menu', error: error.message });
  }
};
