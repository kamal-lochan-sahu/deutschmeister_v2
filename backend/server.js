require("dotenv").config();
const express = require("express");
const cors = require("cors");
const aiRouter = require("./routes/ai");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || "*" }));
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok", app: "DeutschMeister" }));
app.use("/api/ai", aiRouter);

app.listen(PORT, () => console.log(`✅ DeutschMeister Backend running on port ${PORT}`));
