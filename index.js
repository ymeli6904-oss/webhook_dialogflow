const express = require("express");
const app = express();

app.use(express.json());

// DATA JADWAL (contoh)
const jadwal = {
  senin : [
    { jam: "07:00", mapel: "Matematika" },
    { jam: "09:00", mapel: "Bahasa Indonesia" }
  ],
  selasa: [
    { jam: "07:00", mapel: "IPA" },
    { jam: "09:00", mapel: "IPS" }
  ],
  rabu: [
    { jam: "07:00", mapel: "Bahasa Inggris" }
  ],
  kamis: [
    { jam: "07:00", mapel: "Matematika" },
    { jam: "09:00", mapel: "Bahasa Indonesia" }
  ],
  jumat: [
    { jam: "07:00", mapel: "Matematika" },
    { jam: "09:00", mapel: "Bahasa Indonesia" }
  ]
};

app.post("/webhook", (req, res) => {
  const intent = req.body.queryResult.intent.displayName;

  if (intent === "Cek_Jadwal_Hari_Ini") {
    
    const today = new Date().toLocaleDateString("en-US", {
      weekday: "long"
    });

    const hariIni = jadwal[today];

    if (!hariIni) {
      return res.json({
        fulfillmentText: "Tidak ada jadwal hari ini."
      });
    }

    let responseText = `Jadwal hari ini (${today}):\n`;

    hariIni.forEach((item) => {
      responseText += `Jam ${item.jam} - ${item.mapel}\n`;
    });

    res.json({
      fulfillmentText: responseText
    });
  }
});

app.listen(3000, () => {
  console.log("Server jalan");
});
