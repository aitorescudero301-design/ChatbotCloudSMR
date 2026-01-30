const messages = document.getElementById("messages");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(text, sender) {
    const div = document.createElement("div");
    div.classList.add("message", sender);
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

sendBtn.addEventListener("click", () => {
    const userText = input.value.trim();
    if (!userText) return;

    addMessage(userText, "user");
    input.value = "";

    callAPI(userText);
});

async function callAPI(text) {
    const url = "TU_ENDPOINT_DE_RAPIDAPI";
    
    const options = {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "X-RapidAPI-Key": "TU_API_KEY",
            "X-RapidAPI-Host": "TU_HOST"
        },
        body: JSON.stringify({ message: text })
    };

    try {
        const response = await fetch(url, options);
        const data = await response.json();

        const botReply = data.reply || "No he entendido tu pregunta.";
        addMessage(botReply, "bot");

    } catch (error) {
        addMessage("Error al conectar con la API.", "bot");
    }
}