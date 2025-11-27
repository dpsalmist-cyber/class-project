function trafficLight(color){
    if (color == 'red') { 
    alert ("STOP");
} else if (color == 'yellow') {
    alert ("READY");
} else if (color == 'green'){
    alert ("GO");
} else {
    alert ("Invalid color")
}
}
let color = prompt ("enter the color");
trafficLight(color);