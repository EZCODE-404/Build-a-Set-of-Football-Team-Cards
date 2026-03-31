let footballTeam = {
  team: "usa",
  year: 2020,
  headCoach: "bryan",
  players: [
    { name: "joe", position: "forward", isCaptain: false },
    { name: "jow", position: "defender", isCaptain: false },
    { name: "joe", position: "midfielder", isCaptain: false },
    { name: "joey", position: "goalkeeper", isCaptain: true }
  ]
};

document.getElementById("team").textContent = footballTeam.team;
document.getElementById("year").textContent = footballTeam.year;
document.getElementById("head-coach").textContent = footballTeam.headCoach;

const displayPlayer = document.getElementById("player-cards");

function display(playersArray) {
  displayPlayer.innerHTML = "";
  playersArray.forEach(player => {
    const container = document.createElement("div");
    container.className = "player-card";

    const nameElement = document.createElement("h2");
    if (player.isCaptain) {
      nameElement.textContent = "Captain " + player.name;
    } else {
      nameElement.textContent = player.name;
    }

    const positionElement = document.createElement("p");
    positionElement.textContent = "Position: " + player.position;

    container.appendChild(nameElement);
    container.appendChild(positionElement);
    displayPlayer.appendChild(container);
  });
}

// Initial display
display(footballTeam.players);

// Dropdown filter
document.getElementById("players").addEventListener("change", function () {
  const selectedPosition = this.value;
  if (selectedPosition === "all") {
    display(footballTeam.players);
  } else {
    const filtered = footballTeam.players.filter(player => player.position === selectedPosition);
    display(filtered);
  }
});