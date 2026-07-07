const button = document.getElementById("button");
const playButton = document.getElementById("play-button");
const title = document.getElementById("title");
const text = document.getElementById("text");

function updateTitle() {
    const value = text.value.trim();

    if (value === ""){
        title.innerText = "TYPE SOMETHING NOW!!!!"
    }
    else{
        title.innerText = value;
    }
}

button.addEventListener("click", updateTitle);
playButton.addEventListener("click", updateTitle);
