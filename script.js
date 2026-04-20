function addContact() {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;

    if (!name || !phone) return;

    let li = document.createElement("li");
    li.innerText = `${name} - ${phone}`;

    document.getElementById("list").appendChild(li);

    closeModal();
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function openModal() {
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}