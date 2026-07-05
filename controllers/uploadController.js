const fs = require("fs");
const { PDFDocument } = require("pdf-lib");

exports.uploadFile = async (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No file uploaded."
        });
    }

    try {
        console.log(req.file);
        console.log("File Path:", req.file.path);
        console.log("Original Name:", req.file.originalname);

        const pdfBytes = fs.readFileSync(req.file.path);

        console.log("First 20 Bytes:");
        console.log(pdfBytes.slice(0, 20).toString());

        const pdfDoc = await PDFDocument.load(pdfBytes, {
           ignoreEncryption: true
        });

        const totalPages = pdfDoc.getPageCount();

        console.log("Pages:", totalPages);

        res.status(200).json({
            success: true,
            message: "File uploaded successfully!",
            fileName: req.file.filename,
            originalName: req.file.originalname,
            size: req.file.size,
            pages: totalPages
        });

    } catch (error) {

        console.error("PDF ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};