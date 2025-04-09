class Activity {
    constructor(id, title, description, imgUrl) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.imgUrl = imgUrl;
    }
}

class Repository {
    constructor() {
        this.activities = [];
        this.id = 1;
    }

    getAllActivities() {
        return this.activities;
    }

    createActivity(title, description, imgUrl) {
        const activityId = this.id;
        const activity = new Activity(activityId, title, description, imgUrl);
        this.activities.push(activity);
        this.id++;
    }
}

const repository = new Repository();

function instanciarActivity(activity) {
    const { id, title, description, imgUrl } = activity;

    const divcontaineractividades = document.createElement("div");
    const h3title = document.createElement("h3");
    const p = document.createElement("p");
    const img = document.createElement("img");

    h3title.innerHTML = title;
    img.src = imgUrl;
    img.alt = title;
    p.textContent = description;

    divcontaineractividades.classList.add("card_activity");
    
    divcontaineractividades.appendChild(h3title);
    divcontaineractividades.appendChild(img);
    divcontaineractividades.appendChild(p);

    return divcontaineractividades;
}

function convertirelementos() {
    const contenedor = document.getElementById("contenedor_actividades");

    contenedor.innerHTML = "";

    const todasLasActividades = repository.getAllActivities();

    const elementosHTML = todasLasActividades.map(instanciarActivity);

    elementosHTML.forEach(elemento => {
        contenedor.appendChild(elemento);
    });
}

function handler(event) {
    event.preventDefault();  // Evita la recarga del formulario

    const inputTitle = document.getElementById("input_title");
    const inputDescription = document.getElementById("input_description");
    const inputImgUrl = document.getElementById("input_img_url");

    const title = inputTitle.value;
    const description = inputDescription.value;
    const imgUrl = inputImgUrl.value;

    if (!title || !description || !imgUrl) {
        alert("Todos los campos son requeridos.");
        return;
    }

    repository.createActivity(title, description, imgUrl);
    convertirelementos();

    inputTitle.value = "";
    inputDescription.value = "";
    inputImgUrl.value = "";
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("agregar").addEventListener("click", handler);
});