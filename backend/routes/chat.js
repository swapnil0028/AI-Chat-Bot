const express = require("express");
const router = express.Router();
const { saveMessage } = require("../services/chatService");
const { v4: uuidv4 } = require("uuid");

router.post("/", async (req, res) => {
  try {
    let { userId, message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // create anonymous user
    if (!userId) {
      userId = uuidv4();
    }

    // save user message
    await saveMessage(userId, "user", message);

    // TEMP bot reply
    const botReply = "Got it 🙂 I'm here with you.";

    // save bot message
    await saveMessage(userId, "assistant", botReply);

    res.json({
      userId,
      reply: botReply,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
