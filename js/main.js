let menuOpen = false;
let systemIndex = 0;


// ==========================
// FOOTER SELECTOR PS4 STYLE
// ==========================

const systemItems = Array.from(
    document.querySelectorAll(".system-option")
);


function updateSystemSelection(){

    systemItems.forEach((item,index)=>{

        if(index === systemIndex){
            item.classList.add("active");
        }else{
            item.classList.remove("active");
        }

    });

}


updateSystemSelection();



// ==========================
// CARRUSEL APLICACIONES
// ==========================

const list = document.querySelector(".carousel-list");
const items = Array.from(document.querySelectorAll(".carousel-item"));

const selectedTitle = document.querySelector(".selected-title");
const selectedDescription = document.querySelector(".selected-description");


// Capas de imagen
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



function crossfade(layers, activeKey, imageUrl){

    const nextKey = activeKey === "a" ? "b" : "a";

    const oldLayer = layers[activeKey];
    const newLayer = layers[nextKey];


    newLayer.style.backgroundImage = imageUrl;

    newLayer.classList.remove(
        "visible",
        "leaving"
    );


    newLayer.offsetHeight;


    requestAnimationFrame(()=>{

        newLayer.classList.add("visible");

        oldLayer.classList.add("leaving");

    });


    return nextKey;

}



function updateSelected(item){

    const newImage = item.style.backgroundImage;


    activeSelected =
        crossfade(
            selectedLayers,
            activeSelected,
            newImage
        );


    activeHeader =
        crossfade(
            headerLayers,
            activeHeader,
            newImage
        );


    selectedTitle.style.opacity = 0;
    selectedDescription.style.opacity = 0;



    setTimeout(()=>{


        selectedTitle.textContent =
            item.dataset.title;


        selectedDescription.textContent =
            item.dataset.description;


        selectedTitle.style.opacity = 1;
        selectedDescription.style.opacity = 1;


    },TRANSITION_MS * .4);

}




function fixCurrentWidths(){

    const itemWidth =
        list.clientWidth / items.length;


    items.forEach(item=>{

        item.style.width =
            `${itemWidth}px`;

        item.style.flex =
            "0 0 auto";

    });


    return itemWidth;

}



function clearFixedWidths(){

    items.forEach(item=>{

        item.style.width="";
        item.style.flex="";

    });

}




function next(){

    if(isAnimating || items.length===0)
        return;


    isAnimating=true;


    const itemWidth =
        fixCurrentWidths();



    current.style.width =
        `${itemWidth}px`;


    current.style.flex =
        "0 0 auto";


    list.appendChild(current);



    list.style.transition="none";
    list.style.transform="translateX(0)";

    list.offsetHeight;



    list.style.transition =
        `transform ${TRANSITION_MS}ms cubic-bezier(.22,1,.36,1)`;


    list.style.transform =
        `translateX(-${itemWidth}px)`;



    const finishedItem=current;


    current=items.shift();


    updateSelected(current);



    setTimeout(()=>{


        list.removeChild(current);


        items.push(finishedItem);


        list.style.transition="none";

        list.style.transform="translateX(0)";


        clearFixedWidths();


        isAnimating=false;


    },TRANSITION_MS);

}




function previous(){

    if(isAnimating || items.length===0)
        return;



    isAnimating=true;



    const itemWidth =
        fixCurrentWidths();



    current.style.width =
        `${itemWidth}px`;


    current.style.flex =
        "0 0 auto";



    list.insertBefore(
        current,
        list.firstChild
    );



    list.style.transition="none";


    list.style.transform =
        `translateX(-${itemWidth}px)`;


    list.offsetHeight;



    list.style.transition =
        `transform ${TRANSITION_MS}ms cubic-bezier(.22,1,.36,1)`;


    list.style.transform =
        "translateX(0)";



    const finishedItem=current;



    current=items.pop();



    updateSelected(current);



    setTimeout(()=>{


        list.removeChild(current);


        items.unshift(finishedItem);


        list.style.transition="none";


        list.style.transform="translateX(0)";


        clearFixedWidths();


        isAnimating=false;



    },TRANSITION_MS);

}





// ==========================
// ESTADO INICIAL
// ==========================


selectedLayers[activeSelected]
.style.backgroundImage =
current.style.backgroundImage;


selectedLayers[activeSelected]
.classList.add("visible");



headerLayers[activeHeader]
.style.backgroundImage =
current.style.backgroundImage;


headerLayers[activeHeader]
.classList.add("visible");



selectedTitle.textContent =
current.dataset.title;


selectedDescription.textContent =
current.dataset.description;





// ==========================
// TECLADO
// ==========================


document.addEventListener("keydown",(e)=>{


    // FOOTER ABIERTO

    if(menuOpen){


        if(e.key==="ArrowRight"){


            systemIndex++;


            if(systemIndex >= systemItems.length)
                systemIndex=0;


            updateSystemSelection();

        }



        if(e.key==="ArrowLeft"){


            systemIndex--;


            if(systemIndex < 0)
                systemIndex =
                systemItems.length-1;


            updateSystemSelection();

        }



        return;

    }



    // FOOTER CERRADO

    if(e.key==="ArrowRight")
        next();


    if(e.key==="ArrowLeft")
        previous();



});





// ==========================
// ABRIR / CERRAR FOOTER
// ==========================


const footer =
document.querySelector("footer");


const openMenu =
document.querySelector(".open-menu");



document.addEventListener("keydown",(e)=>{


    if(e.key==="ArrowUp"){


        menuOpen=true;


        footer.classList.add("open");


        openMenu.classList.add("open");


        updateSystemSelection();


    }




    if(e.key==="ArrowDown"){


        menuOpen=false;


        footer.classList.remove("open");


        openMenu.classList.remove("open");


    }


});


// ============================================================
// MANDO VIRTUAL — solo botones (D-pad + Triangulo/Circulo/X/Cuadrado)
// Independiente: sus propios keydown/keyup, no toca otra logica.
// ============================================================
(function () {
  const KEY_TO_BUTTON = {
    ArrowUp: 'dpad-up',
    ArrowDown: 'dpad-down',
    ArrowLeft: 'dpad-left',
    ArrowRight: 'dpad-right',
    Enter: 'btn-cross',
    Escape: 'btn-circle',
    KeyJ: 'btn-square',
    KeyK: 'btn-triangle',
  };

  const PREVENT_DEFAULT = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

  function setPressed(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const wasPressed = el.classList.contains('pressed');
    el.classList.add('pressed');
    if (!wasPressed) {
      el.classList.remove('pulse');
      void el.getBoundingClientRect(); // fuerza reflow para poder repetir la animacion
      el.classList.add('pulse');
    }
  }

  function setReleased(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('pressed');
  }

  window.addEventListener('keydown', (e) => {
    const id = KEY_TO_BUTTON[e.code];
    if (!id) return;
    if (PREVENT_DEFAULT.has(e.code)) e.preventDefault();
    setPressed(id);
  });

  window.addEventListener('keyup', (e) => {
    const id = KEY_TO_BUTTON[e.code];
    if (id) setReleased(id);
  });

  // limpia la clase de pulso al terminar la animacion, para poder repetirla
  document.addEventListener('animationend', (e) => {
    if (e.animationName === 'quickPulse') e.target.classList.remove('pulse');
  });

  // si la ventana pierde el foco, soltamos todo para no dejar botones "pegados"
  window.addEventListener('blur', () => {
    Object.values(KEY_TO_BUTTON).forEach(setReleased);
  });
})();