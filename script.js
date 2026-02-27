let houses = [];
const SECRET_PASSWORD = "menaimenai999";

// INIT
window.onload = function () {
    const saved = localStorage.getItem("housing_data");

    if (saved) {
        houses = JSON.parse(saved);
    } else {
        houses = [
            {
                id: Date.now(),
                name: "Azamat Akramov",
                phone: "+998 90 999 88 77",
                address: "Toshkent sh., Mirzo Ulug'bek",
                img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750"
            }
        ];
        saveData();
    }

    renderHouses();
};

// SAVE
function saveData() {
    localStorage.setItem("housing_data", JSON.stringify(houses));
}

// MODAL
function toggleModal(id) {
    document.getElementById(id).classList.toggle("hidden");
}

// RENDER
function renderHouses() {
    const grid = document.getElementById("houseGrid");
    const noHouses = document.getElementById("noHouses");

    grid.innerHTML = "";

    if (houses.length === 0) {
        noHouses.classList.remove("hidden");
        return;
    }

    noHouses.classList.add("hidden");

    houses.forEach(house => {
        const card = document.createElement("div");
        card.className = "home-card bg-white rounded-xl shadow p-4";

        card.innerHTML = `
            <img src="${house.img}" class="w-full h-48 object-cover rounded mb-3">
            <h4 class="font-bold">${house.address}</h4>
            <p>${house.name}</p>
            <p class="text-blue-600">${house.phone}</p>
        `;

        grid.appendChild(card);
    });
}

// ADD HOUSE
document.getElementById("houseForm").onsubmit = function (e) {
    e.preventDefault();

    const newHouse = {
        id: Date.now(),
        name: ownerName.value,
        phone: phoneNumber.value,
        address: address.value,
        img: imageUrl.value
    };

    houses.unshift(newHouse);
    saveData();
    renderHouses();
    toggleModal("addHouseModal");

    this.reset();
};

// SEARCH
document.getElementById("searchInput").oninput = function (e) {
    const value = e.target.value.toLowerCase();

    const filtered = houses.filter(h =>
        h.address.toLowerCase().includes(value) ||
        h.name.toLowerCase().includes(value)
    );

    const grid = document.getElementById("houseGrid");
    grid.innerHTML = "";

    filtered.forEach(house => {
        const card = document.createElement("div");
        card.className = "home-card bg-white rounded-xl shadow p-4";

        card.innerHTML = `
            <img src="${house.img}" class="w-full h-48 object-cover rounded mb-3">
            <h4 class="font-bold">${house.address}</h4>
            <p>${house.name}</p>
            <p class="text-blue-600">${house.phone}</p>
        `;

        grid.appendChild(card);
    });
};