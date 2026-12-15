let cities = document.getElementsByClassName("cityM");

let routesData = {
"cairo-alexandria": 220,
"cairo-aswan": 870,
"cairo-luxor": 655,

"alexandria-aswan": 1050,
"alexandria-luxor": 850,
"aswan-luxor": 235,

};

function calculateTrip() {

let from = cities[0].value;
let to = cities[1].value;

let result = document.getElementById("result");

if (from === to) {

    result.innerHTML = "<h3>Choose two different cities</h3>";

}

else {

    let distance = routesData[from + "-" + to];

    if (distance === undefined) {
        distance = routesData[to + "-" + from];
    }

    result.innerHTML =
        "<h3>From: " + from + "</h3>" +
        "<h3>To: " + to + "</h3>" +
        "<h3>Distance: " + distance + " KM</h3>";

}
}