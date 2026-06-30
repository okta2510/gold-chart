

# 📊 Gold Price Chart - Pegadaian (Express + Chart.js)

Simple project untuk menampilkan grafik harga emas Pegadaian menggunakan:

* Node.js + Express (backend proxy)
* Axios (fetch API)
* Chart.js (frontend chart)
* CORS bypass via proxy server

---

# 🚀 Features

* 📈 Grafik harga emas **Jual & Beli**
* 📅 Data 30 hari (bisa extend 7/90/180 hari)
* 🔄 Proxy API untuk menghindari CORS
* ⚡ Realtime timestamp request
* 🎯 Simple HTML dashboard

---

# 🧱 Tech Stack

* Node.js
* Express.js
* Axios
* Chart.js
* CORS middleware

---

# 📁 Project Structure

```
gold-chart/
│
├── server.js        # Express proxy API
├── index.html       # Frontend chart
├── package.json
└── README.md
```

---

# ⚙️ Installation

```bash
git clone <repo-url>
cd gold-chart
npm install
```

---

# ▶️ Run Project

## 1. Start backend server

```bash
node server.js
```

Server running at:

```
http://localhost:3001
```

---

## 2. Open frontend

Open `index.html` using:

* VSCode Live Server (recommended)
* or direct browser (may require CORS allowance)

---

# 🔌 API Endpoint

### Proxy endpoint

```
GET /api/gold
```

Example:

```bash
http://localhost:3001/api/gold
```

---

### Response structure (simplified)

```json
{
  "data": {
    "allGrafik": [
      {
        "tipe": "jual",
        "timeInterval": 30,
        "jsonFluktuasi": {
          "priceList": [
            {
              "harga": "25240",
              "lastUpdate": "2026-06-30 00:00:00"
            }
          ]
        }
      }
    ]
  }
}
```

---

# 📊 Data Mapping

| Type | Description           |
| ---- | --------------------- |
| jual | Harga jual emas       |
| beli | Harga beli emas       |
| 30   | Time interval 30 hari |

---

# 🧠 How It Works

1. Frontend request → `localhost:3001/api/gold`
2. Express proxy fetch data from Pegadaian API
3. Backend returns JSON to frontend
4. Chart.js render:

   * Line chart Jual
   * Line chart Beli

---

# ⚠️ Notes

* API Pegadaian bisa berubah tanpa notice
* Timestamp wajib untuk valid request
* CORS tidak bisa langsung dari browser → harus via Express proxy

---

# 🔥 Future Improvements

* 📊 Dual-axis chart (Jual vs Beli in one graph)
* ⚡ Auto refresh realtime (5s / 1m)
* 💾 Save historical data (SQLite / PostgreSQL)
* 📱 Mobile dashboard UI (Tailwind / Next.js)
* 🔔 Price alert (WhatsApp / Telegram bot)

---

# 👨‍💻 Author

Built for learning & rapid prototyping financial dashboard UI.
