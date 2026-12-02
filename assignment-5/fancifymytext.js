function makeBigger() {
    alert("Hello, world!");
    document.getElementById("text-input").style.fontSize = "24pt";
}

function fancifyText() {
    const textArea = document.getElementById("text-input");
    const isFancy = document.getElementById("fancy").checked;

    if (isFancy) {
        alert("Fancifying your text!");
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else {
        alert("Unfancifying your text!");
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function mooText() {
    const textArea = document.getElementById("text-input");
    let text = textArea.value.toUpperCase();

    let sentences = text.split(".");
    for (let i = 0; i < sentences.length - 1; i++) {
        sentences[i] = sentences[i].trim() + "-Moo";
    }

    textArea.value = sentences.join(". ");
}