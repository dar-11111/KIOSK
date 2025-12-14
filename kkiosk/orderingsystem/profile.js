window.onload = function () {
    let name = localStorage.getItem("userName");
    let id = localStorage.getItem("userID");
    let email = localStorage.getItem("userEmail");
    let contact = localStorage.getItem("userContact");

    if (!name || !id || !email || !contact) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    document.getElementById("profileName").innerText = name;
    document.getElementById("profileID").innerText = id;
    document.getElementById("profileEmail").innerText = email;
    document.getElementById("profileContact").innerText = contact;
};



function openTab(tabName) {
    document.querySelectorAll(".tab-content").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));

    document.getElementById(tabName).classList.add("active");
    event.currentTarget.classList.add("active");
}



// EDIT PROFILE
document.querySelector(".edit-btn").onclick = function () {
    let newName = prompt("Enter new name:", localStorage.getItem("userName"));
    let newContact = prompt("Enter new contact number:", localStorage.getItem("userContact"));

    if (!newName || !newContact) return;

    // Update both session & registered data
    localStorage.setItem("userName", newName);
    localStorage.setItem("userContact", newContact);

    localStorage.setItem("regName", newName);
    localStorage.setItem("regContact", newContact);

    document.getElementById("profileName").innerText = newName;
    document.getElementById("profileContact").innerText = newContact;

    alert("Profile updated!");
};



// LOGOUT
function logout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem("userName");
        localStorage.removeItem("userID");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userContact");

        window.location.href = "login.html";
    }
}



// DARK MODE
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
