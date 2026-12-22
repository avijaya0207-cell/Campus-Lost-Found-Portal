const form = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

let items = JSON.parse(localStorage.getItem("campusItems")) || [];

function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}

function updateStats() {
    document.getElementById("totalItems").textContent = items.length;

    document.getElementById("lostItems").textContent =
        items.filter(item => item.type === "Lost").length;

    document.getElementById("foundItems").textContent =
        items.filter(item => item.type === "Found").length;
}

function displayItems() {
    const searchValue = search.value.toLowerCase();
    const filterValue = filter.value;

    const filteredItems = items.filter(item => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchValue) ||
            item.category.toLowerCase().includes(searchValue) ||
            item.location.toLowerCase().includes(searchValue);

        const matchesFilter =
            filterValue === "All" || item.type === filterValue;

        return matchesSearch && matchesFilter;
    });

    itemList.innerHTML = "";

    if (filteredItems.length === 0) {
        itemList.innerHTML =
            '<p class="empty">No items found. Try another search!</p>';
    }

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        const title = document.createElement("h3");
        title.textContent = item.name;

        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = item.type;

        const details = [
            `Category: ${item.category}`,
            `Location: ${item.location}`,
            `Date: ${item.date}`,
            `Description: ${item.description}`
        ];

        card.appendChild(badge);
        card.appendChild(title);

        details.forEach(detail => {
            const p = document.createElement("p");
            p.textContent = detail;
            card.appendChild(p);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete Report";

        deleteBtn.addEventListener("click", () => {
            deleteItem(item.id);
        });

        card.appendChild(deleteBtn);
        itemList.appendChild(card);
    });

    updateStats();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const newItem = {
        id: Date.now(),
        name: document.getElementById("itemName").value.trim(),
        type: document.getElementById("itemType").value,
        category: document.getElementById("category").value,
        location: document.getElementById("location").value.trim(),
        date: document.getElementById("itemDate").value,
        description: document.getElementById("description").value.trim(),
        contact: document.getElementById("contact").value.trim()
    };

    if (!newItem.name || !newItem.location) {
        alert("Please complete all required fields.");
        return;
    }

    items.unshift(newItem);

    saveItems();
    displayItems();

    form.reset();

    alert("Your report has been submitted successfully!");
    
    document.getElementById("items").scrollIntoView({
        behavior: "smooth"
    });
});

function deleteItem(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this report?"
    );

    if (confirmDelete) {
        items = items.filter(item => item.id !== id);

        saveItems();
        displayItems();
    }
}

search.addEventListener("input", displayItems);
filter.addEventListener("change", displayItems);

displayItems();
