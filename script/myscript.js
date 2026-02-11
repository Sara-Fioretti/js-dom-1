const button = document.getElementById("button");
const immagine = document.getElementById("img-spenta");

button.addEventListener("click",
    function () {
        if (button.innerHTML == 'Accendi') {
            button.innerHTML = 'Spegni'
            immagine.src = 'img/yellow_lamp.png'
        } else {
            button.innerHTML = 'Accendi'
            immagine.src = 'img/white_lamp.png'
        }
    }
)


