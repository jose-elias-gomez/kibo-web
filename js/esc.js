document.addEventListener("keydown", (e) => {

    console.log("Key pressed:", e.key);

    if (e.code === "Numpad6") {

        console.log("Returning to home...");

        window.location.href = "../index.html";

    }

});