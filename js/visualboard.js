const board = document.getElementById("board");
const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const saveBtn = document.getElementById("saveBtn");
const loadBtn = document.getElementById("loadBtn");
const clearBtn = document.getElementById("clearBtn");

const colors = [
    "color1",
    "color2",
    "color3",
    "color4",
    "color5",
    "color6"
];

const sampleImages = [
    "slike/slika1.png",
    "slike/slika2.png",
    "slike/slika3.png",
    "slike/slika4.png"
];

const sampleQuotes = [
    "Svaki veliki uspjeh počinje malim korakom.",
    "Znanje je temelj svakog napretka.",
    "Vjeruj u sebe i svoje sposobnosti.",
    "Svaki dan je nova prilika za učenje.",
    "Kreativnost pretvara ideje u stvarnosti.",
    "Upornost vodi do ostvarenja ciljeva."
];

let highestZIndex = 1;

function makeDraggable(el)
{
    let offsetX = 0;
    let offsetY = 0;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "x";
    delBtn.className = "delete-btn";
    delBtn.title = "Obriši element";

    el.appendChild(delBtn);

    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        el.remove();
    });

    el.addEventListener("mousedown", dragStart);

    function dragStart(e)
    {
        if (e.button !==0) return;
        if (e.target.closest("button")) return;
        if (e.target.isContentEditable) return;

        e.preventDefault();

        el.style.position = "absolute";
        el.style.zIndex = ++highestZIndex;

        const rect = el.getBoundingClientRect();

        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", dragEnd);
    }

    function drag(e)
    {
        const boardRect = board.getBoundingClientRect();

        let x = e.clientX - boardRect.left - board.clientLeft - offsetX;
        let y = e.clientY - boardRect.top - board.clientTop - offsetY;

        const maxX = Math.max(
            0, board.clientWidth - el.offsetWidth
        );

        const maxY = Math.max(
            0, board.clientHeight - el.offsetHeight
        );

        x = Math.max(0, Math.min(x, maxX));
        y = Math.max(0, Math.min(y, maxY));

        el.style.left = x + "px";
        el.style.top = y + "px";
    }

    function dragEnd()
    {
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", dragEnd);
    }
}

function randomPosition(el)
{
    const maxX = Math.max(
        0, board.clientWidth - el.offsetWidth
    );

    const maxY = Math.max(
        0, board.clientHeight - el.offsetHeight
    );

    el.style.left = Math.floor(
        Math.random() * maxX
    ) + "px";

    el.style.top = Math.floor(
        Math.random() * maxY
    ) + "px";

    el.style.zIndex = ++highestZIndex;
}

function createNote(text, color)
{
    const note = document.createElement("div");
    note.className = "note " + color;

    const content = document.createElement("div");

    content.className = "editable-content";
    content.contentEditable = "true";
    content.textContent = text;

    note.appendChild(content);

    makeDraggable(note);

    board.appendChild(note);

    return note;
}

addNoteBtn.addEventListener("click", () => {
   
    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const note = createNote("Napiši nešto...", color);

    randomPosition(note);
});

function createImage(src)
{
    const div = document.createElement("div");
    div.className = "pinned-img";

    const img = document.createElement("img");

    img.src = src;
    img.alt = "Slika na Visual Boardu";
    img.draggable = false;

    div.appendChild(img);

    makeDraggable(div);

    board.appendChild(div);

    return div;
}

addImageBtn.addEventListener("click", () => {
   
    const src = sampleImages[
        Math.floor(Math.random() * sampleImages.length)
    ];

    const image = createImage(src);
    randomPosition(image);

    const img = image.querySelector("img");
    img.addEventListener("load", () => {

        if (image.isConnected)
        {
            randomPosition(image);
        }
    }, { once: true});
});

function createQuote(text)
{
    const quote = document.createElement("div");
    quote.className = "quote";

    const content = document.createElement("div");

    content.className = "editable-content";
    content.contentEditable = "true";
    content.textContent = text;

    quote.appendChild(content);

    makeDraggable(quote);

    board.appendChild(quote);
    
    return quote;
}

addQuoteBtn.addEventListener("click", () => {

    const text = sampleQuotes[
        Math.floor(Math.random() * sampleQuotes.length)
    ];

    const quote = createQuote(text);
    randomPosition(quote);
});

function saveBoard()
{
    try
    {
        const items = [];

        Array.from(board.children).forEach((el) => {
        
            let type;
            let content;

            if (el.classList.contains("note"))
            {
                type = "note";

                content = el.querySelector(".editable-content").innerText;
            }
            else if (el.classList.contains("quote"))
            {
            type = "quote";
            content = el.querySelector(".editable-content").innerText;
        }
        else if (el.classList.contains("pinned-img"))
        {
            type = "image";
            content = el.querySelector("img")
                .getAttribute("src");
        }
        else
        {
            return;
        }

        items.push({
            type: type,
            className: el.className,
            content: content,
            left: el.style.left,
            top: el.style.top,
            zIndex: el.style.zIndex
        });
    });

    localStorage.setItem("visionBoardItems", JSON.stringify(items));

        alert("Visual Board je uspješno sačuvan!");
    }
    catch (error)
    {
        console.error("Greška pri čuvanju:", error);

        alert("Greška pri čuvanju:" + error.message);
    }
}

saveBtn.addEventListener("click", saveBoard);

function loadBoard(showMessage = false)
{
    const data = localStorage.getItem("visionBoardItems");

    if (!data)
    {
        if (showMessage)
        {
            alert("Nema sačuvanog Visual Boarda.");
        }
        return;
    }

    let items;

    try
    {
        items = JSON.parse(data);
        
        if (!Array.isArray(items))
        {
            throw new Error("Neispravni podaci");
        }
    }
    catch (error) 
    {
        alert("Greška prilikom učitavanja podataka.");
        return;
    }

    board.innerHTML = "";
    items.forEach((item) => {

        let el;

        if (item.type === "note")
        {
            const color = colors.find(
                c => item.className.split(" ").includes(c)
            ) || "color1";

            el = createNote(item.content, color);
        }
        else if (item.type === "quote")
        {
            el = createQuote(item.content);
        }
        else if (item.type === "image")
        {
            el = createImage(item.content);
        }
        else
        {
            return;
        }

        el.style.left = item.left;
        el.style.top = item.top;
        el.style.zIndex = item.zIndex || 1;

        highestZIndex = Math.max(
            highestZIndex,
            Number(item.zIndex) || 1
        );
    });

    if (showMessage)
    {
        alert("Visual Board je uspješno učitan!");
    }
}

loadBtn.addEventListener("click", () => {
    loadBoard(true);
});

loadBoard();

clearBtn.addEventListener("click", () => {

    const potvrda = confirm(
        "Da li ste sigurni da želite obrisati cijeli Visual Board?"
    );

    if (potvrda)
    {
        board.innerHTML = "";

        localStorage.removeItem("visionBoardItems");

        highestZIndex = 1;
    }
});