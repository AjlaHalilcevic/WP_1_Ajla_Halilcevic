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
const savePngBtn = document.getElementById("savePngBtn");
const savePdfBtn = document.getElementById("savePdfBtn");
const emailBtn = document.getElementById("emailBtn");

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
        zone: "middle",
        facing: -1
    },

    {
        id: 2,
        name: "Riba klaun",
        image: "slike/riba2_klaun.png",
        zone: "middle",
        facing: 1
    },

    {
        id: 3,
        name: "Plavi hirurg",
        image: "slike/riba3_plavi_hirurg.png",
        zone: "middle",
        facing: 1
    },

    {
        id: 4,
        name: "Zlatna ribica",
        image: "slike/riba4_zlatna_ribica.png",
        zone: "surface",
        facing: 1
    },

    {
        id: 5,
        name: "Kraljevska anđeoska riba",
        image: "slike/riba5_kraljevska_andjeoska_riba.png",
        zone: "bottom",
        facing: -1
    },

    {
        id: 6,
        name: "Patuljasta anđeoska riba",
        image: "slike/riba6_patuljasta_andjeoska_riba.png",
        zone: "bottom",
        facing: 1
    },

    {
        id: 8,
        name: "Jedrasta moli",
        image: "slike/riba8_jedrasta_moli.png",
        zone: "surface",
        facing: 1
    },

    {
        id: 9,
        name: "Neonka",
        image: "slike/riba9_neonka.png",
        zone: "middle",
        facing: -1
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

const foodTypes = [
    {
        id: 1,
        name: "Hrana 1",
        image: "slike/hrana1.png",
        amount: 8,
        sinkSpeed: 22,
        size: 22
    },

    {
        id: 2,
        name: "Hrana 2",
        image: "slike/hrana2.png",
        amount: 12,
        sinkSpeed: 30,
        size: 18
    },

    {
        id: 3,
        name: "Hrana 3",
        image: "slike/hrana3.png",
        amount: 6,
        sinkSpeed: 40,
        size: 26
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

let swimmingEnabled = true;
let bubblesEnabled = true;
let zonesVisible = false;
let lastAnimationTime = 0;
let nightModeEnabled = false;
let isExportingAquarium = false;

let foodParticles = [];
let nextFoodId = 1;

const AQUARIUM_STORAGE_KEY = "wp1_aquarium_data";
let currentBackground = "slike/pozadina1.png";
let isRestoringAquarium = false;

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
                currentBackground = item.image;
                aquarium.style.backgroundImage =
                    `url("${currentBackground}")`;
                
                saveAquarium();
            }
            else if (type === "food")
            {
                feedAquariumFish(item);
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
        foodTypes,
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
        facing: item.facing || 1,
        x: 0,
        y: 0,
        speed: 20 + Math.random() * 35,
        direction: Math.random() < 0.5 ? -1 : 1,
        dragging: false
    };

    aquariumData.push(newItem);
    createAquariumElement(newItem);
    updateAquariumCounters();
}

function createAquariumElement(item, restorePosition = false)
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

    if (restorePosition)
    {
        const maxX = Math.max(0, aquariumItems.clientWidth - element.offsetWidth);
        const maxY = Math.max(0, aquariumItems.clientHeight - element.offsetHeight);

        item.x = Math.max(0, Math.min(item.x, maxX));
        item.y = Math.max(0, Math.min(item.y, maxY));

        element.style.left = item.x + "px";
        element.style.top = item.y + "px";
    }
    else
    {
        setInitialPosition(element, item);
    }
    if (item.type === "fish")
    {
        image.style.transform =
        `scaleX(${item.direction * item.facing})`;
    }
    makeAquariumDraggable(element, item);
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
    saveAquarium();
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
        item.dragging = true;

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
        if (!isDragging)
        {
            return;
        }

        isDragging = false;
        item.dragging = false;

        saveAquarium();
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

function getFishZoneBounds(item, element)
{
    const height = aquarium.clientHeight;
    const waterHeight = height * 0.90;
    const zoneHeight = waterHeight / 3;
    const fishHeight = element.offsetHeight;
    let minY = 0;
    let maxY = 0;

    switch (item.zone)
    {
        case "surface":
            minY = 0;
            maxY = zoneHeight - fishHeight;
            break;

        case "middle":
            minY = zoneHeight;
            maxY = zoneHeight * 2 - fishHeight;
            break;

        case "bottom":
            minY = zoneHeight * 2;
            maxY = waterHeight - fishHeight;
            break;
    }

    const limitY = Math.max(0, waterHeight - fishHeight);
    minY = Math.min(minY, limitY);
    maxY = Math.min(limitY, Math.max(minY, maxY));

    return {
        minY: minY,
        maxY: maxY
    };
}

function animateFish(timestamp)
{
    if (lastAnimationTime === 0)
    {
        lastAnimationTime = timestamp;
    }

    const deltaTime = Math.min(
        (timestamp - lastAnimationTime) / 1000, 
        0.05
    );

    lastAnimationTime = timestamp;

    if (!isExportingAquarium)
    {
        animateFood(deltaTime);
    }

    if (swimmingEnabled)
    {
        aquariumData.forEach(item => {

            if (item.type !== "fish" || item.dragging)
            {
                return;
            }

            const element = aquariumItems.querySelector(
                `[data-id="${item.id}"]`
            );

            if (!element)
            {
                return;
            }

            const image = element.querySelector("img");

            const nearestFood = findNearestFood(item, element);

            if (nearestFood)
            {
                moveFishToFood(
                    item,
                    element,
                    nearestFood,
                    deltaTime
                );

                return;
            }

            const maxX = Math.max(0, aquarium.clientWidth - element.offsetWidth);

            let newX = item.x +
                item.speed * item.direction * deltaTime;

            if (newX <= 0)
            {
                newX = 0;
                item.direction = 1;
            }
            else if (newX >= maxX)
            {
                newX = maxX;
                item.direction = -1;
            }

            item.x = newX;

            const bounds = getFishZoneBounds(
                item,
                element
            );

            if (item.y < bounds.minY)
            {
                item.y = Math.min(
                    bounds.minY,
                    item.y + 40 * deltaTime
                );
            }
            else if (item.y > bounds.maxY)
            {
                item.y = Math.max(
                    bounds.maxY,
                    item.y - 30 * deltaTime
                );
            }

            element.style.left = item.x + "px";
            element.style.top = item.y + "px"

            image.style.transform =
                `scaleX(${item.direction * item.facing})`;
        });
    }

    requestAnimationFrame(animateFish);
}

requestAnimationFrame(animateFish);

swimBtn.addEventListener("click", () => {
    swimmingEnabled = !swimmingEnabled;

    if (swimmingEnabled)
    {
        swimBtn.textContent = "Pauziraj plivanje";
    }
    else
    {
        swimBtn.textContent = "Pokreni plivanje";
    }
});

zonesBtn.addEventListener("click", () => {

    zonesVisible = !zonesVisible;
    aquariumZones.classList.toggle(
        "visible",
        zonesVisible
    );

    if (zonesVisible)
    {
        zonesBtn.textContent = "Sakrij zone";
    }
    else
    {
        zonesBtn.textContent = "Prikaži zone";
    }
});

function createBubbles()
{
    bubbleLayer.innerHTML = "";

    for (let i = 0; i < 25; i++)
    {
        const bubble = document.createElement("div");
        bubble.className = "bubble";

        const size = 5 + Math.random() * 15;
        bubble.style.width = size + "px";
        bubble.style.height = size + "px";
        bubble.style.left = (3 + Math.random() * 94) + "%";
        bubble.style.animationDuration = (5 + Math.random() * 7) + "s";
        bubble.style.animationDelay = (-Math.random() * 10) + "s";
        bubble.style.setProperty(
            "--bubble-rise",
            -(aquarium.clientHeight * 0.95) + "px"
        );

        bubbleLayer.appendChild(bubble);
    }
}

createBubbles();

bubblesBtn.addEventListener("click", () => {
    
    bubblesEnabled = !bubblesEnabled;

    if (bubblesEnabled)
    {
        bubbleLayer.style.display = "block";
        bubblesBtn.textContent = "Isključi mjehuriće";
    }
    else
    {
        bubbleLayer.style.display = "none";
        bubblesBtn.textContent = "Uključi mjehuriće";
    }
});

window.addEventListener("resize", createBubbles);

nightModeBtn.addEventListener("click", () => {
    
    nightModeEnabled = !nightModeEnabled;
    aquarium.classList.toggle(
        "night-mode",
        nightModeEnabled
    );

    if (nightModeEnabled)
    {
        nightModeBtn.textContent = "Dnevni režim";
    }
    else
    {
        nightModeBtn.textContent = "Noćni režim";
    }
});

const clearAquariumModal = document.getElementById("clearAquariumModal");
const confirmClearAquarium = document.getElementById("confirmClearAquarium");
const cancelClearAquarium = document.getElementById("cancelClearAquarium");

clearAquariumBtn.addEventListener("click", () => {
    clearAquariumModal.style.display = "flex";
});

function closeClearAquariumModal()
{
    clearAquariumModal.style.display = "none";
}

cancelClearAquarium.addEventListener("click", closeClearAquariumModal);
clearAquariumModal.addEventListener("click", (e) => {

    if (e.target === clearAquariumModal)
    {
        closeClearAquariumModal();
    }
});

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape")
    {
        closeClearAquariumModal();
    }
});

function clearAquarium()
{
    aquariumData = [];
    foodParticles = [];
    aquariumItems.innerHTML = "";
    foodLayer.innerHTML = "";
    feedingTotal = 0;
    selectedItem = null;
    nextItemId = 1;
    nextFoodId = 1;
    updateAquariumCounters();
}

confirmClearAquarium.addEventListener("click", () => {
    
    clearAquarium();
    closeAquariumModal();
});

function feedAquariumFish(food)
{
    const hasFish = aquariumData.some(
        item => item.type === "fish"
    );

    if (!hasFish)
    {
        alert(
            "Prvo dodajte barem jednu ribu u akvarijum."
        );

        return;
    }

    if (foodParticles.length + food.amount > 60)
    {
        alert(
            "U akvarijumu već ima dovoljno hrane."
        );

        return;
    }

    feedingTotal++;

    updateAquariumCounters();

    for (let i = 0; i < food.amount; i++)
    {
        createFoodParticle(food);
    }
}

function createFoodParticle(food)
{
    const element = document.createElement("img");
    element.className = "fish-food";
    element.src = food.image;
    element.alt = food.name;
    element.draggable = false;

    const size = food.size * (0.8 + Math.random() * 0.4);

    const maxX = Math.max(0, aquarium.clientWidth - size);

    const particle = {
        id: nextFoodId++,
        element: element,
        x: maxX * (0.15 + Math.random() * 0.70),
        y: -size - Math.random() * 60,
        size: size,
        speed: food.sinkSpeed * (0.8 + Math.random() * 0.4),
        age: 0
    };

    element.style.width = size + "px";
    element.style.height = size + "px";
    element.style.left = particle.x + "px";
    element.style.top = particle.y + "px";

    foodLayer.appendChild(element);
    foodParticles.push(particle);
}

function animateFood(deltaTime)
{
    for (let i = foodParticles.length - 1; i >= 0; i--)
    {
        const food = foodParticles[i];
        food.age += deltaTime;

        const bottom = Math.max(0, aquarium.clientHeight * 0.90 - food.size);
        food.y = Math.min(
            bottom,
            food.y + food.speed * deltaTime
        );
        food.element.style.top = food.y + "px";

        if (food.age >= 30)
        {
            food.element.remove();
            foodParticles.splice(i, 1);
        }
    }
}

function findNearestFood(item, element)
{
    let nearestFood = null;
    let shortestDistance = Infinity;

    const fishX = item.x + element.offsetWidth / 2;
    const fishY = item.y + element.offsetHeight / 2;

    foodParticles.forEach(food => {

        if (food.y < 0)
        {
            return;
        }

        const foodX = food.x + food.size / 2;
        const foodY = food.y + food.size / 2;

        const distance = Math.hypot(
            foodX - fishX,
            foodY - fishY
        );

        if (distance < shortestDistance)
        {
            shortestDistance = distance;
            nearestFood = food;
        }
    });

    return nearestFood;
}
function moveFishToFood(item, element, food, deltaTime)
{
    const fishX = item.x + element.offsetWidth / 2;
    const fishY = item.y + element.offsetHeight / 2;

    const foodX = food.x + food.size / 2;
    const foodY = food.y + food.size / 2;

    const dx = foodX - fishX;
    const dy = foodY - fishY;

    const distance = Math.hypot(dx, dy);

    if (distance < 18)
    {
        eatFood(food.id);
        return;
    }

    const feedingSpeed = item.speed * 1.8;

    const step = Math.min(
        feedingSpeed * deltaTime,
        distance
    );

    item.x += (dx / distance) * step;
    item.y += (dy / distance) * step;

    const maxX = Math.max(
        0,
        aquarium.clientWidth - element.offsetWidth
    );

    const maxY = Math.max(
        0,
        aquarium.clientHeight * 0.96 -
        element.offsetHeight
    );

    item.x = Math.max(0, Math.min(item.x, maxX));
    item.y = Math.max(0, Math.min(item.y, maxY));

    if (Math.abs(dx) > 2)
    {
        item.direction = dx > 0 ? 1 : -1;
    }

    element.style.left = item.x + "px";
    element.style.top = item.y + "px";

    const image = element.querySelector("img");

    image.style.transform =
        `scaleX(${item.direction * item.facing})`;
}

function eatFood(id)
{
    const index = foodParticles.findIndex(
        food => food.id === id
    );

    if (index !== -1)
    {
        foodParticles[index].element.remove();
        foodParticles.splice(index, 1);
    }
}

function saveAquarium()
{
    if (isRestoringAquarium)
    {
        return;
    }

    const savedAquarium = {

        version: 1,
        items: aquariumData.map(item => ({
            ...item,
            dragging: false
        })),

        nextItemId: nextItemId,
        feedingTotal: feedingTotal,
        background: currentBackground,
        settings: {
            swimmingEnabled: swimmingEnabled,
            bubblesEnabled: bubblesEnabled,
            zonesVisible: zonesVisible,
            nightModeEnabled: nightModeEnabled
        }
    };
    try
    {
        localStorage.setItem(
            AQUARIUM_STORAGE_KEY,
            JSON.stringify(savedAquarium)
        );
    }
    catch (error)
    {
        console.error(
            "Greska pri cuvanju akvarijuma:",
            error
        );
    }
}

function loadAquarium()
{
    try
    {
        const savedData = localStorage.getItem(AQUARIUM_STORAGE_KEY);

        if (!savedData)
        {
         return;
        }

        const savedAquarium = JSON.parse(savedData);

        if (!saveAquarium || !Array.isArray(savedAquarium.items))
        {
            return;
        }

        isRestoringAquarium = true;
        aquariumItems.innerHTML = "";
        selectedItem = null;
        aquariumData = savedAquarium.items.map(
            item => ({
                ...item,
                dragging: false
            })
        );

        nextItemId = savedAquarium.nextItemId || 1;
        feedingTotal = savedAquarium.feedingTotal || 0;
        currentBackground =
            savedAquarium.background ||
            "slike/pozadina1.png";

        aquarium.style.backgroundImage =
            `url("${currentBackground}")`;

        const settings = savedAquarium.settings || {};

        swimmingEnabled =
            settings.swimmingEnabled ?? true;
        bubblesEnabled =
            settings.bubblesEnabled ?? true;
        zonesVisible =
            settings.zonesVisible ?? false;
        nightModeEnabled =
            settings.nightModeEnabled ?? false;
        aquariumData.forEach(item => {

        createAquariumElement(item, true);
        });

        applyAquariumSettings();
        updateAquariumCounters();
    }
    catch (error)
    {
        console.error(
            "Greska pri ucitavanju akvarijuma:",
            error
        );
    }
    finally
    {
        isRestoringAquarium = false;
    }
}

function applyAquariumSettings()
{
    swimBtn.textContent = swimmingEnabled
        ? "Pauziraj plivanje"
        : "Pokreni plivanje";

    bubbleLayer.style.display = bubblesEnabled
        ? "block"
        : "none";

    bubblesBtn.textContent = bubblesEnabled
        ? "Isključi mjehuriće"
        : "Uključi mjehuriće";

    aquariumZones.classList.toggle(
        "visible",
        zonesVisible
    );

    zonesBtn.textContent = zonesVisible
        ? "Sakrij zone"
        : "Prikaži zone";

    aquarium.classList.toggle(
        "night-mode",
        nightModeEnabled
    );

    nightModeBtn.textContent = nightModeEnabled
        ? "Dnevni režim"
        : "Noćni režim";
}

swimBtn.addEventListener("click", saveAquarium);
bubblesBtn.addEventListener("click", saveAquarium);
zonesBtn.addEventListener("click", saveAquarium);
nightModeBtn.addEventListener("click", saveAquarium);

loadAquarium();
setInterval(saveAquarium, 5000);
window.addEventListener("pagehide", saveAquarium);
document.addEventListener("visibilitychange", () => {

    if (document.visibilityState === "hidden")
    {
        saveAquarium();
    }
});

async function captureAquarium()
{
    if (isExportingAquarium)
    {
        throw new Error("Izvoz je već pokrenut.");
    }

    isExportingAquarium = true;

    const previousSwimmingState = swimmingEnabled;
    swimmingEnabled = false;
    aquarium.classList.add("export-mode");
    savePngBtn.disabled = true;
    savePdfBtn.disabled = true;
    emailBtn.disabled = true;

    try
    {
        await new Promise(resolve => {
            requestAnimationFrame(resolve);
        });

        const canvas = await html2canvas(aquarium, {
            scale:2,
            useCORS: true,
            backgroundColor: null,
            logging: false
        });

        return canvas;
    }
    finally
    {
        aquarium.classList.remove("export-mode");
        swimmingEnabled = previousSwimmingState;
        isExportingAquarium = false;
        savePngBtn.disabled = false;
        savePdfBtn.disabled = false;
        emailBtn.disabled = false;
    }
}

async function exportAquariumPNG() 
{
    try
    {
        const canvas = await captureAquarium();

        const link = document.createElement("a");
        link.download = "Moj_Akvarijum.png";
        link.href = canvas.toDataURL("image/png");
        document.body.appendChild(link);

        link.click();
        link.remove();
    }
    catch (error)
    {
        console.error("Greška pri PNG izvozu:", error);
        alert("Snimanje akvarijuma nije uspjelo.");
    }
}

savePngBtn.addEventListener("click", exportAquariumPNG);

async function exportAquariumPDF() 
{
    try
    {
        const canvas = await captureAquarium();
        const imageData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a4"
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 15;

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(24);
        pdf.setTextColor(23, 54, 93);
        pdf.text(
            "Moj interaktivni akvarijum", 
            pageWidth / 2,
            17,
            { align: "center" }
        );

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(11);
        pdf.setTextColor(100, 116, 139);
        pdf.text(
            "Student Fun Zone - Web programiranje",
            pageWidth / 2,
            24,
            { align: "center" }
        );

        const date = new Date().toLocaleDateString("bs-BA");
        pdf.setFontSize(10);
        pdf.text(
            "Datum kreiranja: " + date,
            pageWidth / 2,
            30,
            { align: "center" }
        );

        const totalFish = aquariumData.filter(
            item => item.type === "fish"
        ).length;

        const totalPlants = aquariumData.filter(
            item => item.type === "plant"
        ).length;

        pdf.setFillColor(235, 242, 249);

        pdf.roundedRect(
            margin,
            36,
            pageWidth - margin * 2,
            15,
            3,
            3,
            "F"
        );

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(11);
        pdf.setTextColor(23, 54, 93);
        pdf.text(
            "Broj riba: " + totalFish,
            pageWidth / 6,
            45,
            { align: "center" }
        );

        pdf.text(
            "Broj biljaka: " + totalPlants,
            pageWidth / 2,
            45,
            { align: "center" }
        );

        pdf.text(
            "Broj hranjenja: " + feedingTotal,
            pageWidth * 5 / 6,
            45,
            { align: "center" }
        );

        const availableWidth = pageWidth - margin * 2;
        const availableHeight = pageHeight - 75;
        const ratio = Math.min(
            availableWidth / canvas.width,
            availableHeight / canvas.height
        );

        const imageWidth = canvas.width * ratio;
        const imageHeight = canvas.height * ratio;
        const imageX = (pageWidth - imageWidth) / 2;
        const imageY = 57;

        pdf.addImage(
            imageData,
            "PNG",
            imageX,
            imageY,
            imageWidth,
            imageHeight
        );

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(9);
        pdf.setTextColor(100, 116, 139);
        pdf.text(
            "IPI Akademija Tuzla | Web programiranje | Projekat 1",
            pageWidth / 2,
            pageHeight - 8,
            { align: "center" }
        );

        pdf.save("Moj_Akvarijum.pdf");
    }
    catch (error)
    {
        console.error("Greška pri PDF izvozu:", error);
        alert("Kreiranje PDF dokumenta nije uspjelo.");
    }   
}

savePdfBtn.addEventListener("click", exportAquariumPDF);

const aquariumEmailModal = document.getElementById("aquariumEmailModal");
const aquariumEmailForm = document.getElementById("aquariumEmailForm");
const aquariumEmailAddress = document.getElementById("aquariumEmailAddress");
const aquariumEmailSubject = document.getElementById("aquariumEmailSubject");
const aquariumEmailMessage = document.getElementById("aquariumEmailMessage");
const downloadAquariumEmailPdf = document.getElementById("downloadAquariumEmailPdf");
const cancelAquariumEmail = document.getElementById("cancelAquariumEmail");

emailBtn.addEventListener("click", () => {

    aquariumEmailModal.style.display = "flex";

    aquariumEmailAddress.focus();
});

function closeAquariumEmailModal()
{
    aquariumEmailModal.style.display = "none";
}

cancelAquariumEmail.addEventListener(
    "click",
    closeAquariumEmailModal
);

aquariumEmailModal.addEventListener("click", (e) => {

    if (e.target === aquariumEmailModal)
    {
        closeAquariumEmailModal();
    }
});

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape")
    {
        closeAquariumEmailModal();
    }
});

downloadAquariumEmailPdf.addEventListener(
    "click",
    async () => {

        downloadAquariumEmailPdf.disabled = true;

        try
        {
            await exportAquariumPDF();
        }
        finally
        {
            downloadAquariumEmailPdf.disabled = false;
        }
    }
);

aquariumEmailForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const recipient =
        aquariumEmailAddress.value.trim();

    const subject =
        aquariumEmailSubject.value.trim();

    const message =
        aquariumEmailMessage.value.trim();

    if (!aquariumEmailForm.checkValidity())
    {
        aquariumEmailForm.reportValidity();
        return;
    }

    const totalFish = aquariumData.filter(
        item => item.type === "fish"
    ).length;

    const totalPlants = aquariumData.filter(
        item => item.type === "plant"
    ).length;

    const emailBody =
        message +
        "\n\nStatistika akvarijuma:" +
        "\nBroj riba: " + totalFish +
        "\nBroj biljaka: " + totalPlants +
        "\nBroj hranjenja: " + feedingTotal +
        "\n\nKreirano u okviru projekta iz Web programiranja.";

    const mailtoLink =
        "mailto:" + encodeURIComponent(recipient) +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(emailBody);

    window.location.href = mailtoLink;

    closeAquariumEmailModal();
});