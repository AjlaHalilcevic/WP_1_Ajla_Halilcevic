const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const eraserBtn = document.getElementById("eraserBtn");

let drawing = false;
let currentColor = colorPicker.value;
let isErasing = false;

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    const scaleX = canvas.width / canvas.clientWidth;
    const scaleY = canvas.height / canvas.clientHeight;

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    return {
        x: (clientX - rect.left - canvas.clientLeft) * scaleX,
        y: (clientY - rect.top - canvas.clientTop) * scaleY
    };
}

function startDraw(e) {
    drawing = true;

    const position = getPosition(e);

    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
    draw(e);
}

function endDraw() {
    drawing = false;
    ctx.beginPath();
}

function draw(e) {
    if (!drawing) return;

    const position = getPosition(e);

    ctx.lineWidth = Number(brushSize.value);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.globalCompositeOperation = isErasing
    ? "destination-out"
    : "source-over";

    ctx.strokeStyle = currentColor;

    ctx.lineTo(position.x, position.y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(position.x, position.y);
}

canvas.addEventListener("mousedown", startDraw);
window.addEventListener("mouseup", endDraw);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseleave", endDraw);

canvas.addEventListener("touchstart", (e) => {
    e.preventDefault();
    startDraw(e);
}, {passive: false});

canvas.addEventListener("touchmove", (e) => {
    e.preventDefault();
    draw(e);
}, { passive: false });
canvas.addEventListener("touchend", endDraw);
canvas.addEventListener("touchcancel", endDraw);

colorPicker.addEventListener("input", () => {
    currentColor = colorPicker.value;
    isErasing = false;
    eraserBtn.textContent = "Briši";
});

eraserBtn.addEventListener("click", () => {
    isErasing = !isErasing;

    eraserBtn.textContent = isErasing ? "Piši" : "Briši";
});

clearBtn.addEventListener("click", (e) => {
    e.preventDefault();

    drawing = false;

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
});

function prepareImage() {
    const exportCanvas = document.createElement("canvas");

    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;

    const exportCtx = exportCanvas.getContext("2d");

    exportCtx.fillStyle = "#ffffff";
    exportCtx.fillRect(0, 0, canvas.width, canvas.height);

    exportCtx.drawImage(canvas, 0, 0);
    return exportCanvas.toDataURL("image/png");
}

saveBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const image = prepareImage();
    const link = document.createElement("a");

    link.href = image;
    link.download = "whiteboard_crtez.png";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

const savePdfBtn = document.getElementById("savePdfBtn");

savePdfBtn.addEventListener("click", function (e) {

    e.preventDefault();

    console.log("PDF dugme je aktivirano.");

    try {

        if (!window.jspdf) {
            throw new Error("jsPDF biblioteka nije ucitana.");
        }

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF("landscape", "mm", "a4");

        const image = prepareImage();

        pdf.addImage(image, "PNG", 15, 25, 267, 148.33);

        pdf.save("whiteboard_crtez.pdf");

        console.log("PDF je uspjesno kreiran.");

    } catch (error) {

        console.error("Greska pri kreiranju PDF-a:", error);

        alert("PDF nije kreiran: " + error.message);

    }

});

const emailBtn = document.getElementById("emailBtn");
const emailModal = document.getElementById("emailModal");
const emailAddress = document.getElementById("emailAddress");
const emailForm = document.getElementById("emailForm");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");

emailBtn.addEventListener("click", () => {
    emailModal.style.display = "flex";
    emailAddress.value = "";
    emailAddress.focus();
});

function closeEmailModal() {
    emailModal.style.display = "none";
    emailForm.reset();
}

cancelEmailBtn.addEventListener("click", () => {
    closeEmailModal();
});

emailForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const email = emailAddress.value.trim();

    const subject = "Interaktivni Whiteboard";

    const body =
        "Poštovani,\n\n" +
        "Šaljem Vam crtež kreiran pomoću " +
        "Interaktivnog Whiteboarda.\n\n" +
        "Lijep pozdrav!";

    const mailtoLink = 
        "mailto:" + encodeURIComponent(email) +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

        savePdfBtn.click();
        closeEmailModal();

        window.location.href = mailtoLink;
});

emailModal.addEventListener("click", (e) => {
    if (e.target === emailModal) {
        closeEmailModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeEmailModal();
    }
});