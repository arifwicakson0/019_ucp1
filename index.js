const express = require('express');
const app = express();
const db = require('./models');
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));

app.listen(PORT, () => {
  console.log('server started on port 3000');
})

db.sequelize.sync()
.then(() => {
  app.listen(3000, () => {
    console.log('Server started');
  });
})

.catch((err) => {
  console.log(err);
});

// --- RUTE API ---

// 1. Rute untuk membuat musik baru
app.post('/musik', async (req, res) => {
  const data = req.body;
  try {
    const musik = await db.musik.create(data);
    res.status(201).send(musik); // 201 = Created
  } catch (err) {
    res.status(500).send({ message: 'Gagal membuat musik', error: err.message });
  }
});

// 2. Rute untuk mengambil SEMUA musik
app.get('/musik', async (req, res) => {
  try {
    const musik = await db.musik.findAll();
    res.send(musik);
  } catch (err) {
    res.status(500).send({ message: 'Gagal mengambil data', error: err.message });
  }
});

// 3. Rute untuk mengambil SATU musik berdasarkan ID (YANG HILANG)
app.get('/musik/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const musik = await db.musik.findByPk(id);

    if (!musik) {
      return res.status(404).send({ message: 'musik tidak di temukan' });
    }
    res.send(musik);
  } catch (err) {
    res.status(500).send({ message: 'Gagal mengambil data', error: err.message });
  }
});


// 4. Rute untuk meng-update musik berdasarkan ID
app.put('/musik/:id', async (req, res) => {
  const id = req.params.id;
  const data = req.body; 

  try {
    const musik = await db.musik.findByPk(id);

    if (!musik) {
      return res.status(404).send({ message: 'musik tidak di temukan' });
    }
    
    await musik.update(data);
    res.send(musik); // Kirim data yang sudah di-update

  } catch (err) {
    res.status(500).send({ message: 'Gagal meng-update musik', error: err.message });
  }
});

// 5. Rute untuk menghapus musik berdasarkan ID
app.delete('/musik/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const musik = await db.musik.findByPk(id);
    
    if (!musik) {
      return res.status(404).send({ message: 'musik tidak di temukan' });
    }

    await musik.destroy();
    res.send({ message: 'musik berhasil di hapus' });
  } catch (err) {
    res.status(500).send({ message: 'Gagal menghapus musik', error: err.message });
  }
});