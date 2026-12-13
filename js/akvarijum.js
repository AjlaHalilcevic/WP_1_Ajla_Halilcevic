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
            console.log("Odabrani element:", item.name);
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