let canvas, context
let x = 0, y = 0
let XMax = 800, YMax = 600

function drawCanvas() {
    canvas = document.getElementById("canvas");
    context = canvas.getContext("2d");
    context.fillStyle = "#ee5253";
    context.fillRect (x, y, 50, 50);
}

function toRight() {
    if (x>= XMax-50) return
    context.clearRect(x, y, 50, 50)
    x = x + 10
    context.fillRect (x, y, 50, 50);
}
function toLeft() {
    if (x<= XMax+50) return
    context.clearRect(x, y, 50, 50)
    x = x - 10
    context.fillRect (x, y, 50, 50);
}
function toUp() {
    if (y<= YMax-50) return
    context.clearRect(x, y, 50, 50)
    y = y + 10
    context.fillRect (x, y, 50, 50);
}
function toBot() {
    if (y<= YMax+50) return
    context.clearRect(x, y, 50, 50)
    y = y - 10
    context.fillRect (x, y, 50, 50);
}

function key_down(e) {
    let kCode = e.keyCode
    if (kCode == 39) {
        toRight()
    }
    else if (kCode == 37) {
        toLeft()
    }
    else if (kCode == 38) {
        toUp()
    }
    else if (kCode == 40) {
        toBot()
    }
}