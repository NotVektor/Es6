import { User, Alert } from "./classes.js";

const form = document.getElementById("form");
const inputPassword = document.getElementById("inputPassword");
const newUser = document.getElementById("new");
const togglePassword = document.getElementById("togglePassword");
const toggleIcon = togglePassword.getElementsByTagName("i")[0]

const alert = new Alert(document.getElementById("alert"));

const users = [
    new User("ciccioGamer", "ciccio1"),
    new User("icardi", "wandanara"),
    new User("khaby", "tiktok"),
    new User("rocco", "siffredi33"),
    new User("anna", "tatangelo")
];

togglePassword.addEventListener('click', () => {
    const showing = inputPassword.type === "password"
    inputPassword.type = showing? "text" : "password";
    toggleIcon.classList.toggle("bi-eye");
    toggleIcon.classList.toggle("bi-eye-slash-fill");
    togglePassword.classList.toggle("btn-outline-secondary")
    togglePassword.classList.toggle("btn-secondary")
})

function isValidUser(check_user) {
    for (const user of users) {
        if (check_user.equals(user))
            return true;
    }
    return false;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const form_data = new FormData(form);
    const input_user = new User(
        form_data.get("username"),
        form_data.get("password")
    );

    if (!isValidUser(input_user)) {
        alert.show("danger", "Password e/o utente non valido!");
        inputPassword.value = "";
        // pulizia con password sbagliata
    } else {
        alert.show("success", "Accesso effettuato con successo!");
    }
});

newUser.addEventListener('click', () => {
    alert.show("warning", "Funzione non implementata");
})

