document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const userInput = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userMessage = userInput.value.trim();

    if (!userMessage) {
      return;
    }

    // Add user message to chat box
    addMessageToChatBox("user", userMessage);
    userInput.value = "";

    // Show "Thinking..." message
    const thinkingMessageElement = addMessageToChatBox(
      "bot",
      "Thinking...",
      true
    );

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          conversation: [{ role: "user", content: userMessage }],
        }),
      });

      if (!response.ok) {
        thinkingMessageElement.textContent =
          "Failed to get response from server.";
        return;
      }

      const data = await response.json();

      if (data && data.result) {
        thinkingMessageElement.textContent = data.result;
      } else {
        thinkingMessageElement.textContent = "Sorry, no response received.";
      }
    } catch (error) {
      console.error("Error:", error);
      thinkingMessageElement.textContent =
        "Failed to get response from server.";
    }
  });

  function addMessageToChatBox(role, content, isThinking = false) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("chat-message", `${role}-message`);

    if (isThinking) {
      messageElement.classList.add("thinking");
      // Add animated dots
      const thinkingText = document.createElement("span");
      thinkingText.textContent = "Thinking";
      const dots = document.createElement("span");
      dots.classList.add("dots");
      dots.textContent = "...";
      messageElement.appendChild(thinkingText);
      messageElement.appendChild(dots);
    } else {
      messageElement.textContent = content;
    }

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageElement;
  }
});
