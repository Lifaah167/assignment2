function setGrey() {
    document.body.style.backgroundColor = "#bfbfbf";
    document.body.style.color = "#000";
}

function setBlack() {
    document.body.style.backgroundColor = "#000";
    document.body.style.color = "#fff";
}

function setGreen() {
    document.body.style.backgroundColor = "#2e8b57";
    document.body.style.color = "#fff";
}

function setRandom() {
    const colors = [
        { bg: "#bfbfbf", text: "#000" },
        { bg: "#000", text: "#fff" },
        { bg: "#2e8b57", text: "#fff" }
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor.bg;
    document.body.style.color = randomColor.text;
}
