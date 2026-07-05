const fs = require("fs");
const path = require("path");
const libre = require("libreoffice-convert");

exports.convertPdfToWord = async (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No PDF uploaded."
        });
    }

    try {

        const pdfFile = fs.readFileSync(req.file.path);

        libre.convert(pdfFile, ".docx", undefined, (err, done) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "PDF to Word conversion failed."
                });
            }

            const outputName =
                Date.now() + ".docx";

            const outputPath =
                path.join(__dirname, "../output", outputName);

            fs.writeFileSync(outputPath, done);

            res.download(outputPath);

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};