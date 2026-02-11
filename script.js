function updateClock() {
    const now = new Date();

    // Extract the components from the 'now' object
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add leading zeros so it looks like 09:05:01 instead of 9:5:1
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Combine them into a string and update the HTML
    const timeString = `${hours}:${minutes}:${seconds}`;
    document.getElementById("time").innerText = timeString;

    // Handle the date display
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("date").innerText = now.toLocaleDateString(undefined, options);
}

// Update every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);

// Call it immediately so there's no 1-second delay when the page loads
updateClock();