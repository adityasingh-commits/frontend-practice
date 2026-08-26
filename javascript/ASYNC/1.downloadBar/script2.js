

let grow = 0;       // Stores download percentage

let isDownloading = false;      //downloading status

// Will store the ID returned by setInterval()
// We need this ID so we can stop the interval later
let dwn;

// Selecting HTML elements
const btn = document.querySelector("button");
const h1 = document.querySelector("h1");
const inner = document.querySelector(".inner");


// Button Click Event
btn.addEventListener("click", function () {

    // ----------------------------------
    // CASE 1 : Download is already running
    // ----------------------------------
    if (isDownloading) {

        
        clearInterval(dwn);         // Stop the interval immediately

        grow = 0;        // Reset progress back to 0


        // Update UI
        h1.innerHTML = "0%";
        inner.style.width = "0%";

        // Restore button
        btn.style.backgroundColor='green'
        btn.innerHTML = "Download";
        btn.style.opacity = "1";

        // No download is running now
        isDownloading = false;

        console.log("Download Cancelled");

        // Exit the function
        return;
    }

    // CASE 2 : START A NEW DOWNLOAD

    // Mark download as active
    isDownloading = true;

    // Change button text
    btn.innerHTML = "Cancel";
    btn.style.backgroundColor = 'red'

    // In case the previous download was cancelled,
    // start again from 0
    grow = 0;

    h1.innerHTML = "0%";
    inner.style.width = "0%";

    // Random speed (smaller = faster)
    let num = 50 + Math.floor(Math.random() * 50);

    console.log("Download Started");

    // START DOWNLOADING
    dwn = setInterval(function () {

        grow++;     // Increase progress
        h1.innerHTML = grow + "%";      // Update percentage text
        inner.style.width = grow + "%";     // Increase progress bar width

        // ----------------------------------
        // DOWNLOAD FINISH
        // ----------------------------------
        if (grow >= 100) {

            clearInterval(dwn);     // Stop interval
            btn.innerHTML = "Downloaded";       // Update button
            btn.style.backgroundColor='green'   
            btn.style.opacity = "0.5";      // Make button look disabled

            // Download has finished
            isDownloading = false;
            btn.style.pointerEvents = 'none'

            console.log("Download Completed");
        }

    }, num);

});