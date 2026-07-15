const express = require('express');
const noblox = require('noblox.js');
const app = express();
const PORT = process.env.PORT || 3000;

const GRUP_ID = process.env.GROUP_ID;
const COOKIE = process.env.COOKIE;

async function start() {
    try {
        await noblox.setCookie(COOKIE);
        console.log("Roblox botuna giriş yapıldı!");
    } catch (err) {
        console.log("Roblox Giriş Hatası: " + err.message);
    }
}
start();

app.get('/terfi', async (req, res) => {
    const isim = req.query.isim;
    if (!isim) return res.send("Hata: İsim yok");

    try {
        const id = await noblox.getIdFromUsername(isim);
        await noblox.promote(GRUP_ID, id);
        res.send("Başarılı");
    } catch (err) {
        res.send("Hata: " + err.message);
    }
});

app.listen(PORT, () => console.log(`Köprü ${PORT} portunda aktif!`));
