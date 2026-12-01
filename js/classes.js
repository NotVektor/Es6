export class User {
    constructor(username, password) {
        this.username = username;
        this.password = password;
    }

    equals(user) {
        return (user instanceof User &&
            this.username == user.username &&
            this.password == user.password);
    }
}

export class Alert {
    constructor(element, is_hidden) {
        this.element = element;
        this.shown = is_hidden;
    }

    clean() {
        this.element.classList.remove("alert-success", "alert-danger", "alert-warning");
        this.element.textContent = "";
    }

    async hide() {
        if (!this.shown) return;
        this.element.classList.add("hidden");
        await sleep(200);
        this.clean();
        this.shown = false;
    }

    show(type, text) {
        this.element.classList.remove("hidden");
        this.clean();
        this.element.classList.add("alert-" + type);
        this.element.textContent = text;
        this.shown = true;
    }

}

export async function sleep(milliseconds) {
    await new Promise(r => setTimeout(r, milliseconds));
}