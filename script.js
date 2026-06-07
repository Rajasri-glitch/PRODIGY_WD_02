// ==========================
// DOM ELEMENTS
// ==========================

const display =
document.getElementById("display");

const startBtn =
document.getElementById("startBtn");

const pauseBtn =
document.getElementById("pauseBtn");

const resetBtn =
document.getElementById("resetBtn");

const lapBtn =
document.getElementById("lapBtn");

const downloadBtn =
document.getElementById("downloadBtn");

const lapList =
document.getElementById("lapList");

const lapCount =
document.getElementById("lapCount");

const fastestLap =
document.getElementById("fastestLap");

const slowestLap =
document.getElementById("slowestLap");

const themeBtn =
document.getElementById("themeBtn");

const sessionDate =
document.getElementById("sessionDate");

// ==========================
// STOPWATCH VARIABLES
// ==========================

let startTime;
let elapsedTime = 0;
let timerInterval;
let running = false;

let laps =
JSON.parse(
localStorage.getItem("laps")
) || [];

// ==========================
// SESSION DATE
// ==========================

const now = new Date();

sessionDate.innerText =
`Session Started: ${now.toLocaleString()}`;

// ==========================
// FORMAT TIME
// ==========================

function pad(number,size){

    return String(number)
    .padStart(size,'0');
}

function formatTime(ms){

    const milliseconds =
    ms % 1000;

    const seconds =
    Math.floor(ms / 1000) % 60;

    const minutes =
    Math.floor(ms / 60000) % 60;

    const hours =
    Math.floor(ms / 3600000);

    return `${pad(hours,2)}:${pad(minutes,2)}:${pad(seconds,2)}:${pad(milliseconds,3)}`;
}

// ==========================
// UPDATE DISPLAY
// ==========================

function updateDisplay(){

    elapsedTime =
    Date.now() - startTime;

    display.innerText =
    formatTime(elapsedTime);
}

// ==========================
// START
// ==========================

function startTimer(){

    if(!running){

        startTime =
        Date.now() - elapsedTime;

        timerInterval =
        setInterval(updateDisplay,10);

        running = true;
    }
}

// ==========================
// PAUSE
// ==========================

function pauseTimer(){

    if(running){

        clearInterval(timerInterval);

        elapsedTime =
        Date.now() - startTime;

        running = false;
    }
}

// ==========================
// RESET
// ==========================

function resetTimer(){

    clearInterval(timerInterval);

    running = false;

    elapsedTime = 0;

    display.innerText =
    "00:00:00:000";
}

// ==========================
// RECORD LAP
// ==========================

function recordLap(){

    if(!running) return;

    const lap = {

        id: Date.now(),

        time: elapsedTime,

        display: formatTime(elapsedTime),

        recordedAt:
        new Date().toLocaleTimeString()

    };

    laps.unshift(lap);

    localStorage.setItem(
        "laps",
        JSON.stringify(laps)
    );

    renderLaps();
}

// ==========================
// RENDER LAPS
// ==========================

function renderLaps(){

    lapList.innerHTML = "";

    lapCount.innerText =
    laps.length;

    if(laps.length === 0){

        fastestLap.innerText = "--";
        slowestLap.innerText = "--";

        return;
    }

    const times =
    laps.map(lap => lap.time);

    const fastest =
    Math.min(...times);

    const slowest =
    Math.max(...times);

    fastestLap.innerText =
    formatTime(fastest);

    slowestLap.innerText =
    formatTime(slowest);

    laps.forEach((lap,index)=>{

        const li =
        document.createElement("li");

        let lapClass = "";

        if(lap.time === fastest){

            lapClass = "fastest";
        }

        if(lap.time === slowest){

            lapClass = "slowest";
        }

        li.classList.add(lapClass);

        li.innerHTML = `
        <div>
            <strong>Lap ${laps.length-index}</strong>
            <br>
            ${lap.display}
        </div>

        <small>
            ${lap.recordedAt}
        </small>
        `;

        lapList.appendChild(li);

    });
}

// ==========================
// DOWNLOAD LAPS
// ==========================

function downloadLaps(){

    if(laps.length === 0){

        alert(
        "No lap records available."
        );

        return;
    }

    let content =
    "STOPWATCH LAP RECORDS\n\n";

    laps.forEach((lap,index)=>{

        content +=
        `Lap ${laps.length-index}: ${lap.display}\n`;

    });

    const blob =
    new Blob([content],{
        type:"text/plain"
    });

    const link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "lap-records.txt";

    link.click();
}

// ==========================
// THEME TOGGLE
// ==========================

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

});

// ==========================
// BUTTON EVENTS
// ==========================

startBtn.addEventListener(
"click",
startTimer
);

pauseBtn.addEventListener(
"click",
pauseTimer
);

resetBtn.addEventListener(
"click",
resetTimer
);

lapBtn.addEventListener(
"click",
recordLap
);

downloadBtn.addEventListener(
"click",
downloadLaps
);

// ==========================
// KEYBOARD SHORTCUTS
// ==========================

document.addEventListener(
"keydown",
(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        if(running){

            pauseTimer();
        }
        else{

            startTimer();
        }
    }

    if(e.key==="r"){

        resetTimer();
    }

    if(e.key==="l"){

        recordLap();
    }

});

// ==========================
// INITIAL LOAD
// ==========================

renderLaps();