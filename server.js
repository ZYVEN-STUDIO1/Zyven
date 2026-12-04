// npm install express cors ytmusic-api
const express = require('express');
const cors = require('cors');
const YTMusic = require('ytmusic-api');

const app = express();
app.use(cors());

let ytmusic;

async function init() {
  ytmusic = new YTMusic();
  await ytmusic.initialize();
  console.log('YTMusic siap');
}

app.get('/api/search', async (req, res) => {
  try {
    const q = req.query.q || 'top hits indonesia';
    const songs = await ytmusic.searchSongs(q);
    const results = songs.slice(0, 24).map(s => ({
      id: s.videoId,
      title: s.name,
      artist: s.artist?.name || 'Unknown',
      cover: s.thumbnails?.[s.thumbnails.length - 1]?.url || ''
    }));
    res.json({ results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/trending', async (req, res) => {
  try {
    // ytmusic-api tidak punya endpoint "trending" resmi,
    // jadi kita pakai pencarian preset sebagai pengganti
    const songs = await ytmusic.searchSongs('top hits indonesia 2025');
    const results = songs.slice(0, 24).map(s => ({
      id: s.videoId,
      title: s.name,
      artist: s.artist?.name || 'Unknown',
      cover: s.thumbnails?.[s.thumbnails.length - 1]?.url || ''
    }));
    res.json({ results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

init().then(() => {
  app.listen(3000, () => console.log('Backend jalan di http://localhost:3000'));
});
