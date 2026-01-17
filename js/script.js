// Minta nama user saat halaman dibuka
let name = prompt("Masukkan nama Anda:");

// Cek jika user tidak mengisi apa-apa
if (name === null || name.trim() === "") {
    name = "Guest";
}

// Ambil elemen span dari HTML
let nameElement = document.getElementById("userName");

// Ganti isi teks dengan nama user
nameElement.textContent = name;

// Ambil elemen form
const form = document.getElementById("messageForm");
form.addEventListener("submit", function (event) {
    event.preventDefault(); // mencegah refresh halaman
    const inputName = document.getElementById("name").value.trim();
    const inputEmail = document.getElementById("email").value.trim();
    const inputPhone = document.getElementById("phone").value.trim();
    const inputMessage = document.getElementById("messageText").value.trim();
    if (
        inputName === "" ||
        inputEmail === "" ||
        inputPhone === "" ||
        inputMessage === ""
    ) {
        alert("Semua field wajib diisi!");
        return;
    }
    if (!inputEmail.includes("@")) {
        alert("Email tidak valid!");
        return;
    }
    if (isNaN(inputPhone)) {
        alert("Nomor telepon harus berupa angka!");
        return;
    }
    document.getElementById("currentTime").textContent = new Date().toLocaleString();
    document.getElementById("resultName").textContent = inputName;
    document.getElementById("resultEmail").textContent = inputEmail;
    document.getElementById("resultPhone").textContent = inputPhone;
    document.getElementById("resultMessage").textContent = inputMessage;
});

