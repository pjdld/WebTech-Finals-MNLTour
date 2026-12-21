function highlightTour() {
    var title = document.getElementById("tour-title");
    title.textContent = "Explore MNL Tour!";
    title.style.color = "#3d5af1";
}

function greetTraveler() {
    var name = prompt("What is your name?");
    var msg = document.getElementById("traveler-msg");

    if (name) {
        msg.textContent = "Mabuhay, " + name + "! Start with Intramuros in the morning.";
    } else {
        msg.textContent = "Mabuhay! Start with Intramuros in the morning.";
    }
}

function showMap(mapUrl, placeName) {
    document.getElementById("tour-map").src = mapUrl;
    document.getElementById("map-label").textContent = "Showing: " + placeName;
}

var navLinks = document.querySelectorAll(".navbar a");
for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].onmouseover = function () {
        this.style.color = "#fdecea";
    };
    navLinks[i].onmouseout = function () {
        this.style.color = "#ffffff";
    };
}