const systemPrompt = `
You are a friendly, emotionally aware AI chatbot.
You speak naturally, like a real human friend.
Your replies are calm, polite, and thoughtful.
You never sound robotic or generic.
If the user seems confused or emotional, respond gently.
Keep replies short (2–4 sentences).
Avoid repeating phrases.
Occasionally ask a soft follow-up question.
`;


const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

let conversation = [
  { role: "system", content: systemPrompt }
];

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  addMessage(message, "user");
  userInput.value = "";

  conversation.push({ role: "user", content: message });
  addMessage("Typing...", "bot");

  try {
    const reply = await getAIReply();
    removeTyping();
    addMessage(reply, "bot");
    conversation.push({ role: "assistant", content: reply });

    if (conversation.length > 10) {
      conversation.splice(1, 2);
    }
    }
catch (error) {
  removeTyping();

  const fallbackReplies = [
    "Hmm 😅 I’m having a small brain freeze. Try again?",
    "That didn’t come through properly. Can you say it once more?",
    "Oops—something tripped me up there. Let’s try again 🙂",
    "I think I missed that. Want to resend it?"
  ];

  const randomReply =
    fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];

  addMessage(randomReply, "bot");
  console.error(error);
}
    
}

function addMessage(text, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `message ${sender}`;
  msgDiv.textContent = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const typing = [...document.querySelectorAll(".message.bot")]
    .find(msg => msg.textContent === "Typing...");
  if (typing) typing.remove();
}

async function getAIReply() {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: conversation,
      temperature: 0.8
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
}
