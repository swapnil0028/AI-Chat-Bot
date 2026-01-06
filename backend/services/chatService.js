const db = require("../config/firebase");

const saveMessage = async (userId, role, content) => {
  await db.collection("messages").add({
    userId,
    role,
    content,
    createdAt: new Date(),
  });
};

module.exports = { saveMessage };
