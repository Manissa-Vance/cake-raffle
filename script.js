
// Create an empty array to store all participant names.
let participants = [];

// Get the name input field from the HTML.
const nameInput = document.getElementById("nameInput");

// Get the Add Participant button from the HTML.
const addButton = document.getElementById("addButton");

// Get the participant list from the HTML.
const participantList = document.getElementById("participantList");

// Get the participant counter from the HTML.
const participantCount = document.getElementById("participantCount");

// Get the Draw Winner button from the HTML.
const drawButton = document.getElementById("drawButton");

// Get the winner display area from the HTML.
const winnerDisplay = document.getElementById("winnerDisplay");


// Listen for a click on the Add Participant button.
addButton.addEventListener("click", function() {

    // Get the name entered by the user and remove extra spaces.
    const name = nameInput.value.trim();

    // Check whether the input field is empty.
    if (name === "") {

        // Show a warning if the user does not enter a name.
        alert("Please enter your name!");

        // Stop the function if the input is empty.
        return;
    }

    // Add the participant's name to the participants array.
    participants.push(name);

    // Update the participant list displayed on the page.
    updateParticipantList();

    // Clear the input field after successfully adding a name.
    nameInput.value = "";

    // Move the cursor back to the input field for the next participant.
    nameInput.focus();

    // Reset the winner display when a new participant joins.
    winnerDisplay.textContent = "The winner will appear here!";
});


// Create a function to display all registered participants.
function updateParticipantList() {

    // Clear the existing participant list before updating it.
    participantList.innerHTML = "";

    // Loop through every participant in the array.
    participants.forEach(function(name, index) {

        // Create a new list item for each participant.
        const listItem = document.createElement("li");

        // Display the participant's number and name.
        listItem.textContent = (index + 1) + ". " + name;

        // Add the new list item to the participant list.
        participantList.appendChild(listItem);

    });

    // Update the total participant count.
    participantCount.textContent = participants.length;
}


// Listen for a click on the Draw Winner button.
drawButton.addEventListener("click", function() {

    // Check whether there are any registered participants.
    if (participants.length === 0) {

        // Show a warning if the participant list is empty.
        alert("Please add participants before drawing a winner!");

        // Stop the function if nobody has joined.
        return;
    }

    // Generate a random number between zero and the last array index.
    const randomIndex = Math.floor(Math.random() * participants.length);

    // Select the participant at the randomly generated index.
    const winner = participants[randomIndex];

    // Display the winner's name with cake and party emojis.
    winnerDisplay.textContent = "🎂🎉 Congratulations, " + winner + "! You are the winner! 🎉🎂";

});
