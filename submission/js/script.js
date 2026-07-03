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
const noteInput = document.getElementById("noteInput");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesList = document.getElementById("notesList");

addNoteBtn.addEventListener("click", () => {
    const noteText = noteInput.value.trim();
    if (noteText !== "") {
        const noteItem = document.createElement("div");
        noteItem.classList.add("note-item");
        noteItem.textContent = noteText;

        const removeBtn = document.createElement("button");
        removeBtn.classList.add("remove-btn");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", () => {
    notesList.removeChild(noteItem);
});
      

        noteItem.appendChild(removeBtn);
        notesList.appendChild(noteItem);
        noteInput.value = "";
    }
});
const supportForm = document.getElementById("supportForm");
const supportName = document.getElementById("supportName");
const supportEmail = document.getElementById("supportEmail");
const supportReason = document.getElementById("supportReason");
const formMessage = document.getElementById("formMessage");

supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = supportName.value.trim();
    const email = supportEmail.value.trim();
    const reason = supportReason.value.trim();

    if (name === "" || email === "" || reason === "") {
        formMessage.textContent = "Please fill in all the fields.";
        formMessage.classList.remove("success-message");
        formMessage.classList.add("error-message");
    } else {
        formMessage.textContent = "Your support request has been received.";
        formMessage.classList.remove("error-message");
        formMessage.classList.add("success-message");

        supportForm.reset();
    }
});