const express = require("express");
const app = express();

app.use(express.json());

// DATA JADWAL (contoh)
const jadwal = {
  senin : [
    { jam: "07:00", mapel: "bahasa bali" },
    { jam: "08:00", mapel: "Bahasa Indo" },
[,  { jam: "09:30", mapel: "ipas"        },    
  




    

  selasa: [
    { jam: "07:00", mapel: "pjok" },
    { jam: "09:00", mapel: "DDA", },
[,  { jam: "10:30", mapel; "MTK", },  
  rabu: [
 [, { JAM: "07:00", mapel: "ppkn",},
  {jam : "08:30,    mapel: "MTK", },



    









    +
  kamis: [
    { jam: "07:00", mapel: "kka" },
    { jam: "09:00", mapel: "Agama  hindu" }
  ],
  jumat: [
    { jam: "07:00", mapel: "KKA" },
    { jam: "09:00", mapel: "Bahasa inggris" }
  ],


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
