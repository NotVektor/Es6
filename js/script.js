import { User, Alert } from "./classes.js";

const bg = document.getElementById("bg");
const form = document.getElementById("form");
const inputPassword = document.getElementById("inputPassword");
const newUser = document.getElementById("new");
const togglePassword = document.getElementById("togglePassword");
const toggleIcon = togglePassword.getElementsByTagName("i")[0]

const alert = new Alert(document.getElementById("alert"));
const minPwd = 8;
// enum
const Modes = Object.freeze({
    Auth: "Accedi",
    Create: "Registrati"
});
let mode = Modes.Auth;

const users = [
    new User("ciccioGamer", "ciccio1"),
    new User("icardi", "wandanara"),
    new User("khaby", "tiktok"),
    new User("rocco", "siffredi33"),
    new User("anna", "tatangelo")
];

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const form_data = new FormData(form);
    const user = new User(
        form_data.get("username"),
        form_data.get("password")
    );

    if (mode === Modes.Auth) {
        if (users.some(u => u.equals(user))) {
            alert.show("success", "Accesso effettuato con successo!");
            return
        }

        alert.show("danger", "Password e/o utente non valido!");
        inputPassword.value = "";   // pulizia con password sbagliata
        return;
    }

    // if (mode === Modes.Create)
    if (users.some(u => u.username == user.username)) {
        alert.show("warning", "Username gia in uso!");
        return;
    }
    if (user.password.lenght < minPwd) {
        alert.show("warning", "Password troppo corta! (Deve essere di almeno " + minPwd + " caratteri)");
        return;
    }
    const hasUppercase = /[A-Z]/.test(user.password);
    const hasLowercase = /[a-z]/.test(user.password);
    const hasNumber = /\d/.test(user.password);
    const hasSymbol = /[!@#$%^&*()_\-+=\[\]{}:;,.?]/.test(user.password);

    if (!(hasUppercase && hasLowercase && hasNumber && hasSymbol)) {
        alert.show("warning", "La password deve includere almeno una lettara maiuscola, minuscola, cifra e simbolo!");
        return;
    }
    if (password.startsWith(" ") || password.endsWith(" ")) {
        alert.show("warning", "La password non puo iniziare o terminare con uno spazio!");
        return;
    }

    alert.show("success", "Account creato con successo!");
    users.push(user);
    console.log(users);
});

togglePassword.addEventListener('click', () => {
    // change password display
    inputPassword.type = (inputPassword.type === "password") ? "text" : "password";

    // change icon and btn
    toggleIcon.classList.toggle("bi-eye");
    toggleIcon.classList.toggle("bi-eye-slash-fill");
    togglePassword.classList.toggle("btn-outline-secondary");
    togglePassword.classList.toggle("btn-secondary");
})

newUser.addEventListener('click', () => {
    alert.hide();
    newUser.textContent = mode;
    mode = (mode === Modes.Auth) ? Modes.Create : Modes.Auth;
    document.getElementById("title").textContent = mode;
    document.getElementById("formSubmit").textContent = mode;

    // animatin
    const items = Array.from(bg.children);

    const firstPositions = items.map(item => {
        return item.getBoundingClientRect();
    });

    bg.classList.toggle("flex-row-reverse");

    items.forEach((item, index) => {
        const first = firstPositions[index];
        const last = item.getBoundingClientRect();

        const dx = first.left - last.left;
        const dy = first.top - last.top;

        item.animate([
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: 'translate(0, 0)' }
        ], {
            duration: 500,
            easing: 'ease-in-out'
        });
    });
})

