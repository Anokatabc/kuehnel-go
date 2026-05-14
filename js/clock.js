//warum geht clock wohl nicht?
const clok = document.getElementById('clock');

let now = new Date();

initialize();

function initialize(){
    // const delay = Math.abs(now.getMilliseconds()-1000);
    const delay = 1000-now.getMilliseconds();
    setTimeout(updateClock, delay);
}

function clock(){
    let date = new Date();
    let hh = date.getHours().toString().padStart(2, '0');
    let mm = date.getMinutes().toString().padStart(2, '0');
    let ss = date.getSeconds().toString().padStart(2, '0');

    clok.textContent = `Time: ${hh}:${mm}:${ss}`;
}

function updateClock(){
    setInterval(() => {
        clock();
    }, 1000);
}