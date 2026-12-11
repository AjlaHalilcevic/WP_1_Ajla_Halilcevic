const kanbanBoard = document.getElementById("kanbanBoard");

const columns = document.querySelectorAll(".kanban-column");

const addTaskBtn = document.getElementById("addTaskBtn");
const clearBoardBtn = document.getElementById("clearBoardBtn");

const taskModal = document.getElementById("taskModal");
const taskInput = document.getElementById("taskInput");
const modalAdd = document.getElementById("modalAdd");
const modalCancel = document.getElementById("modalCancel");

const clearModal = document.getElementById("clearModal");
const clearYes = document.getElementById("clearYes");
const clearNo = document.getElementById("clearNo");

let draggedTask = null;

addTaskBtn.addEventListener("click", () => {

    taskModal.style.display = "flex";
    taskInput.value = "";
    taskInput.focus();
});

function closeTaskModal()
{
    taskModal.style.display = "none";
    taskInput.value = "";
}

modalCancel.addEventListener("click", closeTaskModal);

clearBoardBtn.addEventListener("click", () => {
    clearModal.style.display = "flex";
});

function closeClearModal()
{
    clearModal.style.display = "none";
}

clearNo.addEventListener("click", closeClearModal);

taskModal.addEventListener("click", (e) => {

    if (e.target === taskModal)
    {
        closeTaskModal();
    }
});

clearModal.addEventListener("click", (e) => {

    if (e.target === clearModal)
    {
        closeClearModal();
    }
});

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape")
    {
        closeTaskModal();
        closeClearModal();
    }
});

function createTask(text)
{
    const task = document.createElement("div");
    task.className = "kanban-task";
    task.draggable = true;

    const taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "task-delete";
    deleteBtn.textContent = "x";
    deleteBtn.title = "Obriši zadatak";
    deleteBtn.addEventListener("click", () => {
    
        task.remove();
        updateTaskCounts();
        saveBoard();
    });

    task.appendChild(taskText);
    task.appendChild(deleteBtn);

    task.addEventListener("dragstart", (e) => {
    
        draggedTask = task;
        task.classList.add("dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", text);
    });

    task.addEventListener("dragged", () => {
        task.classList.remove("dragging");
        columns.forEach(column => {
            column.classList.remove("drag-over");
        });

        draggedTask = null;
    });

    return task;
}

function addTask()
{
    const text = taskInput.value.trim();

    if (text === "")
    {
        alert("Molimo unesite naziv zadatka!");
        taskInput.focus();
        return;
    }

    const task = createTask(text);

    const todoList = document.querySelector(
        '.kanban-column[data-status="todo"] .taskList'
    );

    todoList.appendChild(task);
    updateTaskCounts();
    saveBoard();
    closeTaskModal();
}

modalAdd.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter")
    {
        e.preventDefault();
        addTask();
    }
});

columns.forEach(column => {
    column.addEventListener("dragover", (e) => {

        if (!draggedTask)
        {
            return;
        }

        e.preventDefault();

        e.dataTransfer.dropEffect = "move";

        column.classList.add("drag-over");
    });

    column.addEventListener("draleave", (e) => {

        if (!column.contains(e.relatedTarget))
        {
            column.classList.remove("drag-over");
        }
    });

    column.addEventListener("drop", (e) => {

        e.preventDefault();
        column.classList.remove("drag-over");

        if (draggedTask)
        {
            const taskList = column.querySelector(".taskList");
            taskList.appendChild(draggedTask);
            draggedTask.classList.remove("dragging");
            updateTaskCounts();
            saveBoard();
        }
    });
});

function updateTaskCounts()
{
    columns.forEach(column => {
        
        const count = column.querySelectorAll(".kanban-task").length;

        const counter = column.querySelector(".task-count");

        if (count === 1)
        {
            counter.textContent = "1 zadatak";
        }
        else if (count >= 2 && count <= 4)
        {
            counter.textContent = count + " zadatka";
        }
        else
        {
            counter.textContent = count + " zadataka"
        }
    });
}

function saveBoard()
{
    const boardData = [];
    columns.forEach(column => {

        const status = column.dataset.status;

        const tasks = column.querySelectorAll(".kanban-task");
        tasks.forEach(task => {
            
            boardData.push({
               
                text: task.querySelector(".task-text").textContent,
                status: status

            });
        });
    });

    try
    {
        localStorage.setItem("kanbanBoardTasks", JSON.stringify(boardData));
    }
    catch (error)
    {
        console.error("Greška prilikom čuvanja zadataka:", error);
    }
}

function loadBoard()
{
    try
    {
        const savedData = localStorage.getItem("kanbanBoardTasks");

        if (!savedData)
        {
            return;
        }

        const boardData = JSON.parse(savedData);
        columns.forEach(column => {

            column.querySelector(".taskList").innerHTML = "";
        });

        boardData.forEach(item => {

            const column = Array.from(columns).find(
                col => col.dataset.status === item.status
            );

            if (column)
            {
                const task = createTask(item.text);
                column.querySelector(".taskList").appendChild(task);
            }
        });

        updateTaskCounts();
    }
    catch (error)
    {
        console.error("Greška prilikom učitavanja zadataka:", error);
    }
}

clearYes.addEventListener("click", () => {

    columns.forEach(column => {

        column.querySelector(".taskList").innerHTML = "";
    });

    updateTaskCounts();
    saveBoard();
    closeClearModal();
});

loadBoard();
updateTaskCounts();

const saveBoardBtn = document.getElementById("saveBoardBtn");

async function saveBoardAsPNG() 
{
    try
    {
        const canvas = await html2canvas(kanbanBoard, {
            scale: 2,
            backgroundColor: "#ffffff",
            ignoreElements: (element) => {

                return element.classList.contains("task-delete");
            }
        });

        const imageData = canvas.toDataURL("image/png");

        const link = document.createElement("a");
        
        link.href = imageData;
        link.download = "kanban-board.png";
        document.body.appendChild(link);
        link.click();
        link.remove();
    }   
    catch (error)
    {
        console.error("Greška prilikom snimanja PNG slike:", error);

        alert("Došlo je do greške prilikom snimanja ploče.");
    }
}

saveBoardBtn.addEventListener("click", saveBoardAsPNG);

const savePdfBtn = document.getElementById("savePdfBtn");

async function saveBoardAsPDF()
{
    try
    {
        const canvas = await html2canvas(kanbanBoard, {
            scale: 2,
            backgroundColor: "#ffffff",
            ignoreElements: (element) => {

                return element.classList.contains("task-delete");
            }
        });

        const imageData = canvas.toDataURL("image/png");

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF("landscape", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();

        const pageHeight = pdf.internal.pageSize.getHeight();

        const ratio = Math.min(
            (pageWidth - 20) / canvas.width,
            (pageHeight - 40) / canvas.height
        );

        const imageWidth = canvas.width * ratio;
        
        const imageHeight = canvas.height * ratio;

        const x = (pageWidth - imageWidth) / 2;
        pdf.setFontSize(18);
        pdf.setTextColor(23, 54, 93);
        pdf.text(
            "Interaktivni Kanban Board", 
            pageWidth / 2,
            15,
            { align: "center" }
        );

        pdf.addImage(
            imageData,
            "PNG",
            x,
            25,
            imageWidth,
            imageHeight
        );

        pdf.save("kanban-board.pdf");

        return true;
    }   
    catch (error)
    {
        console.error("Greška prilikom kreiranja PDF-a:", error);

        alert("Došlo je do greške prilikom kreiranja PDF dokumenta.");

        return false;
    }
}

savePdfBtn.addEventListener("click", saveBoardAsPDF);

const emailBtn = document.getElementById("emailBtn");
const emailModal = document.getElementById("emailModal");
const emailForm = document.getElementById("emailForm");
const emailAddress = document.getElementById("emailAddress");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");

emailBtn.addEventListener("click", () => {

    emailModal.style.display = "flex";
    emailAddress.focus();
});

function closeEmailModal()
{
    emailModal.style.display = "none";
    emailForm.reset();
}

cancelEmailBtn.addEventListener("click", closeEmailModal);

emailModal.addEventListener("click", (e) => {

    if (e.target === emailModal)
    {
        closeEmailModal();
    }
});

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape")
    {
        closeEmailModal();
    }
});

emailForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = emailAddress.value.trim();

    const subject = "Interaktivni Kanban Board";

    const body = "Poštovani,\n\n" +
        "Šaljem Vam pregled zadataka kreiran pomoću " +
        "Interaktivnog Kanban Boarda.\n\n" +
        "PDF dokument potrebno je dodati kao prilog.\n\n" +
        "Lijep pozdrav!";

    const mailtoLink = "mailto:" +
        encodeURIComponent(email).replace(/%40/g, "@") +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    const pdfSaved = await saveBoardAsPDF();

    if (!pdfSaved)
    {
        return;
    }

    closeEmailModal();

    window.location.href = mailtoLink;
});