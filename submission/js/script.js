const missions = [
    {
        name: "Protect",
        description: "Create a space where survivors are heard, respected, and supported."
    },
    {
        name: "Repair",
        description: "Promote justice, reparation, and reintegration for victims."
    },
    {
        name: "Raise awareness",
        description: "Break the silence around sexual violence and defend human rights."
    }
];

const missionCardsContainer = document.getElementById("missionCards");

missions.forEach(mission => {
    const card = document.createElement("article");
    card.classList.add("card");

    const title = document.createElement("h3");
    title.textContent = mission.name;

    const description = document.createElement("p");
    description.textContent = mission.description;

    card.appendChild(title);
    card.appendChild(description);

    missionCardsContainer.appendChild(card);
});

