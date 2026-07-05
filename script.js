const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");

const infoName = document.getElementById("infoName");
const infoSize = document.getElementById("infoSize");
const infoStatus = document.getElementById("infoStatus");
const infoPages = document.getElementById("infoPages");

// =============================
// PDF Upload
// =============================

fileInput.addEventListener("change", async function () {

    if (this.files.length > 0) {

        fileName.innerHTML = "✅ " + this.files[0].name;

        infoName.textContent = this.files[0].name;

        infoSize.textContent =
            (this.files[0].size / 1024 / 1024).toFixed(2) + " MB";

        infoStatus.textContent = "Uploading...";

        infoPages.textContent = "-";

        const formData = new FormData();
        formData.append("pdfFile", this.files[0]);

        try {

            const response = await fetch("http://localhost:3000/upload", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            console.log(data);

            if (response.ok) {

                infoStatus.textContent = "Ready for Conversion ✅";

                infoPages.textContent = data.pages;

                alert(data.message);

            } else {

                infoStatus.textContent = "Upload Failed ❌";

                alert(data.message);

            }

        } catch (error) {

            console.log(error);

            infoStatus.textContent = "Server Error ❌";

            alert("Upload Failed!");

        }

    }

});


// =============================
// Search Tool
// =============================

const searchTool = document.getElementById("searchTool");

searchTool.addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    let cards = document.querySelectorAll(".tool-card");

    cards.forEach(card => {

        if (card.innerText.toLowerCase().includes(value)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


// =============================
// PDF TO WORD
// =============================

const pdfToWordBtn = document.getElementById("pdfToWordBtn");
const downloadBtn = document.getElementById("downloadBtn");

pdfToWordBtn.addEventListener("click", async function () {

    if (fileInput.files.length === 0) {

        alert("Please select a PDF file first.");

        return;

    }

    infoStatus.textContent = "Converting PDF to Word...";

    const formData = new FormData();

    formData.append("pdfFile", fileInput.files[0]);

    try {

        const response = await fetch("http://localhost:3000/pdf-to-word", {

            method: "POST",

            body: formData

        });

        if (!response.ok) {

            let errorMessage = "Conversion Failed!";

            try {

                const error = await response.json();

                errorMessage = error.message;

            } catch {

            }

            infoStatus.textContent = "Conversion Failed ❌";

            alert(errorMessage);

            return;

        }

        const blob = await response.blob();

        const url = window.URL.createObjectURL(blob);

        downloadBtn.style.display = "inline-block";

        downloadBtn.onclick = function () {

            const a = document.createElement("a");

            a.href = url;

            a.download = "Converted_File.docx";

            a.click();

        };

        infoStatus.textContent = "Conversion Completed ✅";

        alert("PDF Converted Successfully!");

    } catch (error) {

        console.log(error);

        infoStatus.textContent = "Server Error ❌";

        alert("Server Error!");

    }

});