const canvas = document.getElementById("maze-canvas");
const ctx = canvas.getContext("2d");
const img_testcanvas = document.getElementById("testcanvas");

window.onload = (event) => {
    ctx.drawImage(img_testcanvas,  0, 0, 3600, 3600,);
}