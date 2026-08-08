let checkbox = document.getElementById("agree");


checkbox.onchange = function () {

    if (checkbox.checked) {

        window.location.href = "SaveTrip.html";

    }

};