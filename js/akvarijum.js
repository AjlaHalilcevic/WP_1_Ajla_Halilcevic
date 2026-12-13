const aquarium = document.getElementById("aquarium");
const aquariumItems = document.getElementById("aquariumItems");
const aquariumZones = document.getElementById("aquariumZones");
const bubbleLayer = document.getElementById("bubbleLayer");
const foodLayer = document.getElementById("foodLayer");

const fishCount = document.getElementById("fishCount");
const plantCount = document.getElementById("plantCount");
const feedingCount = document.getElementById("feedingCount");

const addFishBtn = document.getElementById("addFishBtn");
const addPlantBtn = document.getElementById("addPlantBtn");
const feedFishBtn = document.getElementById("feedFishBtn");
const backgroundBtn = document.getElementById("backgroundBtn");

const swimBtn = document.getElementById("swimBtn");
const bubblesBtn = document.getElementById("bubblesBtn");
const nightModeBtn = document.getElementById("nightModeBtn");
const zonesBtn = document.getElementById("zonesBtn");
const clearAquariumBtn = document.getElementById("clearAquariumBtn");

const aquariumModal = document.getElementById("aquariumModal");
const aquariumModalTitle = document.getElementById("aquariumModalTitle");
const aquariumModalDescription = document.getElementById("aquariumModalDescription");
const aquariumOptions = document.getElementById("aquariumOptions");
const cancelAquariumModal = document.getElementById("cancelAquariumModal");

const fishTypes = [
    {
        id: 1,
        name: "Rogati idol",
        image: "slike/riba1_rogati_idol.png",
        zone: "middle"
    },

    {
        id: 2,
        name: "Riba klaun",
        image: "slike/riba2_klaun.png",
        zone: "middle"
    },

    {
        id: 3,
        name: "Plavi hirurg",
        image: "slike/riba3_plavi_hirurg.png",
        zone: "middle"
    },

    {
        id: 4,
        name: "Zlatna ribica",
        image: "slike/riba4_zlatna_ribica.png",
        zone: "surface"
    },

    {
        id: 5,
        name: "Kraljevska anđeoska riba",
        image: "slike/riba5_kraljevska_andjeoska_riba.png",
        zone: "bottom"
    },

    {
        id: 6,
        name: "Patuljasta anđeoska riba",
        image: "slike/riba6_patuljasta_andjeoska_riba.png",
        zone: "bottom"
    },

    {
        id: 8,
        name: "Jedrasta moli",
        image: "slike/riba8_jedrasta_moli.png",
        zone: "surface"
    },

    {
        id: 9,
        name: "Neonka",
        image: "slike/riba9_neonka.png",
        zone: "middle"
    }
];

const plantType = [
    {
        id: 1,
        name: "Biljka 1",
        image: "slike/biljka1.png"
    },

    {
        id: 2,
        name: "Biljka 2",
        image: "slike/biljka2.png"
    },

    {
        id: 3,
        name: "Biljka 3",
        image: "slike/biljka3.png"
    }
];

const foodType = [
    {
        id: 1,
        name: "Hrana 1",
        image: "slike/hrana1.png"
    },

    {
        id: 2,
        name: "Hrana 2",
        image: "slike/hrana2.png"
    },

    {
        id: 3,
        name: "Hrana 3",
        image: "slike/hrana3.png"
    }
];

const backgroundTypes = [
    {
        id: 1,
        name: "Plavi podvodni svijet",
        image: "slike/pozadina1.png"
    },

    {
        id: 2,
        name: "Podvodni pejzaž",
        image: "slike/pozadina2.png"
    }
];

const zoneNames = {
    surface: "Površina",
    middle: "Sredina",
    bottom: "Dno"
};

let aquariumData = [];
let nextItemId = 1;
let feedingTotal = 0;
let selectedItem = null;

function openAquariumModal(title, description, items, type)
{
    aquariumModalTitle.textContent = title;
    aquariumModalDescription.textContent = description;
    aquariumOptions.innerHTML = "";
    items.forEach(item => {
        const option = document.createElement("button");
        option.type = "button";
        option.className = "aquarium-option";

        if (type === "background")
        {
            option.classList.add("background-option");
        }

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const name = document.createElement("span");
        name.className = "aquarium-option-name";
        name.textContent = item.name;
        option.appendChild(image);
        option.appendChild(name);

        if (type === "fish")
        {
            const zone = document.createElement("span");
            zone.className = "aquarium-option-zone";
            zone.textContent = zoneNames[item.zone];
            option.appendChild(zone);
        }

        option.addEventListener("click", () => {
            
            if (type === "fish")
            {
                addAquariumItem(item, "fish");
            }
            else if (type === "plant")
            {
                addAquariumItem(item, "plant");
            }
            else if (type === "background")
            {
                aquarium.style.backgroundImage =
                    `url("${item.image}")`;
            }
            else if (type === "food")
            {
                console.log("Odabrana hrana:", item.name);
            }

            closeAquariumModal();
        });

        aquariumOptions.appendChild(option);
    });

    aquariumModal.style.display = "flex";
}

function closeAquariumModal()
{
    aquariumModal.style.display = "none";
    aquariumOptions.innerHTML = "";
}

cancelAquariumModal.addEventListener("click", closeAquariumModal);

aquariumModal.addEventListener("click", (e) => {

    if (e.target === aquariumModal)
    {
        closeAquariumModal();
    }
});

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape")
    {
        closeAquariumModal();
    }
});

addFishBtn.addEventListener("click", () => {
    openAquariumModal(
        "Odaberite vrstu ribe",
        "Kliknite na ribu koju želite dodati u akvarijum.",
        fishTypes,
        "fish"
    );
});

addPlantBtn.addEventListener("click", () => {
    openAquariumModal(
        "Odaberite biljku",
        "Kliknite na biljku kojom želite ukrasiti akvarijum.",
        plantType,
        "plant"
    );
});

feedFishBtn.addEventListener("click", () => {
    openAquariumModal(
        "Odaberite hranu za ribe",
        "Odaberite hranu kojom želite nahraniti ribe.",
        foodType,
        "food"
    );
});

backgroundBtn.addEventListener("click", () => {
    openAquariumModal(
        "Odaberite pozadinu",
        "Odaberite novi izgled svog akvarijuma.",
        backgroundTypes,
        "background"
    );
});

function addAquariumItem(item, type)
{
    const newItem = {
        id: nextItemId++,
        typeId: item.id,
        type: type,
        name: item.name,
        image: item.image,
        zone: item.zone || "bottom",
        x: 0,
        y: 0
    };

    aquariumData.push(newItem);
    createAquariumElement(newItem);
    updateAquariumCounters();
}

function createAquariumElement(item)
{
    const element = document.createElement("div");
    element.className = "aquarium-item";
    element.dataset.id = item.id;
    element.title = item.name;

    if (item.type === "fish")
    {
        element.classList.add("fish-item");
    }
    else
    {
        element.classList.add("plant-item");
    }

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.draggable = false;
    element.appendChild(image);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "aquarium-delete";
    deleteBtn.textContent = "x";
    deleteBtn.title = "Obriši " + item.name;
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        deleteAquariumItem(item.id);
    });

    element.appendChild(deleteBtn);
    aquariumItems.appendChild(element);
    setInitialPosition(element, item);
    makeAquariumDraggable(element, item);
    element.addEventListener("click", () => {
        selectAquariumItem(element);
    });
}

function setInitialPosition(element, item)
{
    const width = aquariumItems.clientWidth;
    const height = aquariumItems.clientHeight;
    const elementWidth = element.offsetWidth;
    const elementHeight = element.offsetHeight;
    const waterHeight = height * 0.90;
    const zoneHeight = waterHeight / 3;

    let minY = 0;
    let maxY = 0;

    if (item.type === "fish")
    {
        switch (item.zone)
        {
            case "surface":

                minY = 10;
                maxY = zoneHeight - elementHeight;
                break;

            case "middle":

                minY = zoneHeight;
                maxY = zoneHeight * 2 - elementHeight;
                break;

            case "bottom":

                minY = zoneHeight * 2;
                maxY = waterHeight - elementHeight;
                break;
        }

        item.y = minY + Math.random() *
            Math.max(0, maxY - minY);
    }

    else if (item.type === "plant")
    {
        item.y = height * 0.96 - elementHeight;
    }

    item.x = Math.random() *
        Math.max(0, width - elementWidth);

    item.y = Math.max(
        0,
        Math.min(item.y, height - elementHeight)
    );

    element.style.left = item.x + "px";
    element.style.top = item.y + "px";
}

function updateAquariumCounters()
{
    const totalFish = aquariumData.filter(
        item => item.type === "fish"
    ).length;

    const totalPlants = aquariumData.filter(
        item => item.type === "plant"
    ).length;

    fishCount.textContent = totalFish;
    plantCount.textContent = totalPlants;
    feedingCount.textContent = feedingTotal;
}

function selectAquariumItem(element)
{
    if (selectedItem)
    {
        selectedItem.classList.remove("selected");
    }

    selectedItem = element;
    selectedItem.classList.add("selected");
}

aquarium.addEventListener("click", (e) => {

    if (!e.target.closest(".aquarium-item"))
    {
        if (selectedItem)
        {
            selectedItem.classList.remove("selected");
            selectedItem = null;
        }
    }
});

function makeAquariumDraggable(element, item)
{
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    element.addEventListener("pointerdown", (e) => {

        if (e.target.closest("button"))
        {
            return;
        }
        if (e.button !== 0)
        {
            return
        }

        e.preventDefault();
        isDragging = true;
        selectAquariumItem(element);

        const rect = element.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        element.setPointerCapture(e.pointerId);
    });

    element.addEventListener("pointermove", (e) => {

        if (!isDragging)
        {
            return;
        }

        const rect = aquariumItems.getBoundingClientRect();
        let x = e.clientX - rect.left - offsetX;
        let y = e.clientY - rect.top - offsetY;

        const maxX = Math.max(0, aquariumItems.clientWidth - element.offsetWidth);

        const maxY = Math.max(0, aquariumItems.clientHeight - element.offsetHeight);
        x = Math.max(0, Math.min(x, maxX));
        y = Math.max(0, Math.min(y, maxY));
        
        element.style.left = x + "px";
        element.style.top = y + "px";
        item.x = x;
        item.y = y;
    });

    function stopDragging()
    {
        isDragging = false;
    }

    element.addEventListener(
        "pointerup",
        stopDragging
    );

    element.addEventListener(
        "pointercancel",
        stopDragging
    );

    element.addEventListener(
        "lostpointercapture",
        stopDragging
    );
}

function deleteAquariumItem(id)
{
    const element = aquariumItems.querySelector(
        `[data-id="${id}"]`
    );

    if (element)
    {
        if (selectedItem === element)
        {
            selectedItem = null;
        }

        element.remove();
    }

    aquariumData = aquariumData.filter(
        item => item.id !== id
    );

    updateAquariumCounters();
}