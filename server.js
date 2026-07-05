const express = require("express");
const cors = require("cors");

const uploadRoutes = require("./routes/uploadRoutes");
const pdfToWordRoutes = require("./routes/pdfToWordRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("🚀 PDFConvert Pro Backend is Running...");
});

app.use("/upload", uploadRoutes);
app.use("/pdf-to-word", pdfToWordRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});