const list = document.querySelector(".carousel-list");
const items = Array.from(document.querySelectorAll(".carousel-item"));

const selectedTitle = document.querySelector(".selected-title");
const selectedDescription = document.querySelector(".selected-description");

// Capas de crossfade
const selectedLayers = {
    a: document.querySelector(".selected-img .layer-a"),
    b: document.querySelector(".selected-img .layer-b")
};
const headerLayers = {
    a: document.querySelector("header .layer-a"),
    b: document.querySelector("header .layer-b")
};

let activeSelected = "a";
let activeHeader = "a";

const TRANSITION_MS = 500;

let current = items.shift();
current.classList.remove("active");
list.removeChild(current);

let isAnimating = false;

// Crossfade: la capa nueva entra (visible) mientras la vieja sale (leaving),
// siempre superpuestas, nunca ambas en 0.
function crossfade(layers, activeKey, imageUrl) {
    const nextKey = activeKey === "a" ? "b" : "a";
    const oldLayer = layers[activeKey];
    const newLayer = layers[nextKey];

    // Preparamos la nueva capa con la imagen entrante, aún invisible/zoomeada
    newLayer.style.backgroundImage = imageUrl;
    newLayer.classList.remove("visible", "leaving");

    // Forzamos reflow para que la transición se dispare desde el estado inicial
    newLayer.offsetHeight;

    requestAnimationFrame(() => {
        newLayer.classList.add("visible");
        oldLayer.classList.add("leaving");
    });

    return nextKey;
}

function updateSelected(item) {
    const newImage = item.style.backgroundImage;

    activeSelected = crossfade(selectedLayers, activeSelected, newImage);
    activeHeader = crossfade(headerLayers, activeHeader, newImage);

    selectedTitle.style.opacity = 0;
    selectedDescription.style.opacity = 0;

    setTimeout(() => {
        selectedTitle.textContent = item.dataset.title;
        selectedDescription.textContent = item.dataset.description;
        selectedTitle.style.opacity = 1;
        selectedDescription.style.opacity = 1;
    }, TRANSITION_MS * 0.4);
}

function fixCurrentWidths() {
    const itemWidth = list.clientWidth / items.length;
    items.forEach(item => {
        item.style.width = `${itemWidth}px`;
        item.style.flex = "0 0 auto";
    });
    return itemWidth;
}

function clearFixedWidths() {
    items.forEach(item => {
        item.style.width = "";
        item.style.flex = "";
    });
}

function next() {
    if (isAnimating || items.length === 0) return;
    isAnimating = true;

    const itemWidth = fixCurrentWidths();

    current.style.width = `${itemWidth}px`;
    current.style.flex = "0 0 auto";
    list.appendChild(current);

    list.style.transition = "none";
    list.style.transform = "translateX(0)";
    list.offsetHeight;

    list.style.transition = `transform ${TRANSITION_MS}ms cubic-bezier(.22,1,.36,1)`;
    list.style.transform = `translateX(-${itemWidth}px)`;

    const finishingItem = current;
    current = items.shift();
    updateSelected(current);

    setTimeout(() => {
        list.removeChild(current);
        items.push(finishingItem);

        list.style.transition = "none";
        list.style.transform = "translateX(0)";
        clearFixedWidths();

        isAnimating = false;
    }, TRANSITION_MS);
}

function previous() {
    if (isAnimating || items.length === 0) return;
    isAnimating = true;

    const itemWidth = fixCurrentWidths();

    current.style.width = `${itemWidth}px`;
    current.style.flex = "0 0 auto";
    list.insertBefore(current, list.firstChild);

    list.style.transition = "none";
    list.style.transform = `translateX(-${itemWidth}px)`;
    list.offsetHeight;

    list.style.transition = `transform ${TRANSITION_MS}ms cubic-bezier(.22,1,.36,1)`;
    list.style.transform = "translateX(0)";

    const finishingItem = current;
    current = items.pop();
    updateSelected(current);

    setTimeout(() => {
        list.removeChild(current);
        items.unshift(finishingItem);

        list.style.transition = "none";
        list.style.transform = "translateX(0)";
        clearFixedWidths();

        isAnimating = false;
    }, TRANSITION_MS);
}

// Estado inicial: pintamos la capa activa directamente, sin animación
selectedLayers[activeSelected].style.backgroundImage = current.style.backgroundImage;
selectedLayers[activeSelected].classList.add("visible");
headerLayers[activeHeader].style.backgroundImage = current.style.backgroundImage;
headerLayers[activeHeader].classList.add("visible");
selectedTitle.textContent = current.dataset.title;
selectedDescription.textContent = current.dataset.description;

document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") previous();
});


const footer = document.querySelector("footer");
const openMenu = document.querySelector(".open-menu");

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowUp") {
        footer.classList.add("open");
        openMenu.classList.add("open");
    }

    if (e.key === "ArrowDown") {
        footer.classList.remove("open");
        openMenu.classList.remove("open");
    }

});


