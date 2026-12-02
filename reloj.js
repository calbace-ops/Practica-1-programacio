//set the hour
let hour = prompt("indica un numero per l'hora");
let nhour = Number(hour);
while (nhour <= -1 || nhour >= 24) {
    alert("error, proba un altre numero");
    hour = prompt("indica un numero per l'hora");
    nhour = Number(hour);
}

//set the minutes
let minute = prompt("indica un numero per els minuts");
let nminute = Number(minute);
while (nminute <= -1 || nminute >= 60) {
    alert("error, proba un altre numero");
    minute = prompt("indica un numero per els minuts");
    nminute = Number(minute);
}

//set the seconds
let second = prompt("indica un numero per els segons");
let nsecond = Number(second);
while (nsecond <= -1 || nsecond >= 60) {
    alert("error, proba un altre numero");
    second = prompt("indica un numero per els segons");
    nsecond = Number(second);
}

//posar un zero abans del numero (corretgir)
function setZero(nhour) {
    if (nhour<10)
    return(0+nhour)
}

//the time is shown on the screen
alert(`son les ${nhour} : ${nminute} : ${nsecond}`)
