const express = require("express");
const multer = require("multer");
const path = require("path");

const { convertPdfToWord } = require("../controllers/pdfToWordController");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.post("/", upload.single("pdfFile"), convertPdfToWord);

module.exports = router;