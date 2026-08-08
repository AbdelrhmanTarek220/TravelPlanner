let nameInput = document.getElementById("name");
let destination = document.getElementById("destination");
let date = document.getElementById("date");

let saveBtn = document.getElementById("saveBtn");

let display = document.getElementById("display");

// Save Trip Button

saveBtn.onclick = function () {


    let trip = {

        name: nameInput.value,

        destination: destination.value,

        date: date.value

    };


    // Long term storage

    localStorage.setItem(
        "lastTrip",
        JSON.stringify(trip)
    );



    // Temporary storage

    sessionStorage.setItem(
        "currentDestination",
        destination.value
    );


    alert("Trip Saved Successfully");


    showSavedTrip();

};


// Display saved trip

function showSavedTrip() {


    let savedTrip = localStorage.getItem("lastTrip");



    if (savedTrip) {


        let trip = JSON.parse(savedTrip);



        display.innerHTML = `

    Name: ${trip.name} <br>
        Destination: ${trip.destination} <br>
            Date: ${trip.date}

            `;


    }

}

// Load last saved trip when page opens

window.onload = function () {


    showSavedTrip();



    // Retrieve current selection from sessionStorage

    let current = sessionStorage.getItem(
        "currentDestination"
    );


    if (current) {

        destination.value = current;

    }


};

