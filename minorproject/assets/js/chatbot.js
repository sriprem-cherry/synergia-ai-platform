// chatbot.js - SynergiaAI Doubt Clarification Chatbot

document.addEventListener('DOMContentLoaded', () => {

    // 1. Inject Chatbot HTML Structure into the body dynamically
    const chatbotHTML = `
        <button class="chatbot-toggler" title="Open AI Tutor">
            <i class="fa-solid fa-message"></i>
            <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="chatbot">
            <header>
                <div class="chat-title">
                    <i class="fa-solid fa-brain"></i>
                    <h2>Synergia Tutor</h2>
                </div>
                <div class="header-actions">
                    <span id="clear-chat" title="Clear Chat"><i class="fa-solid fa-trash-can"></i></span>
                    <span class="close-btn" title="Close"><i class="fa-solid fa-angle-down"></i></span>
                </div>
            </header>
            <ul class="chatbox">
                <li class="chat incoming">
                    <div class="chat-content">
                        <div class="chat-icon"><i class="fa-solid fa-robot"></i></div>
                        <div>
                            <p>Hi there! 👋 I'm your SynergiaAI tutor. How can I help you with your studies today?</p>
                            <div class="chat-timestamp">${getCurrentTime()}</div>
                        </div>
                    </div>
                </li>
            </ul>
            <div class="chat-input" id="chat-input-container">
                <textarea id="chat-textarea" placeholder="Ask your doubt... e.g. 'Help me with Math'" spellcheck="false" required></textarea>
                <span id="send-btn"><i class="fa-solid fa-paper-plane"></i></span>
            </div>
        </div>
    `;

    // Append standard chatbot to the body
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);

    // 2. Select DOM Elements
    const chatbotToggler = document.querySelector(".chatbot-toggler");
    const closeBtn = document.querySelector(".close-btn");
    const clearBtn = document.querySelector("#clear-chat");
    const chatbox = document.querySelector(".chatbox");
    const chatInput = document.querySelector("#chat-textarea");
    const sendChatBtn = document.querySelector("#send-btn");

    // Predefined AI Knowledge Base (Rule-Based NLP - Beginner Level)
    const knowledgeBase = {
        math: [
            "Mathematics is fun! Are you stuck on Calculus, Algebra, or Geometry?",
            "For derivatives, remember the power rule: d/dx (x^n) = n*x^(n-1). Let me know if you need an example!",
            "I can help with math! Could you provide the specific formula you are trying to solve?"
        ],
        coding: [
            "Coding error? Check for missing semicolons, unmatched brackets, or undefined variables first.",
            "In JavaScript, remember that '===' checks both type and value, while '==' only checks value.",
            "Data structures are crucial! Are you working on Arrays, Linked Lists, or Trees?"
        ],
        schedule: [
            "You can always check your 'Study Schedule' tab in the sidebar to see upcoming lectures.",
            "Time management is key! Make sure to allocate at least 2 hours for self-study today.",
            "Need help planning? Try the Pomodoro technique: 25 minutes of focus, 5 minutes of rest."
        ],
        physics: [
            "Physics doubt? Newton's Second Law is F = m*a. Force equals mass times acceleration.",
            "In thermodynamics, energy cannot be created or destroyed, only transformed (1st Law)."
        ],
        chemistry: [
            "Chemistry can be tricky. Remember OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain.",
            "The pH scale goes from 0 to 14. 7 is neutral, below 7 is acidic, above 7 is basic."
        ],
        greeting: [
            "Hello! I'm ready to help you study.",
            "Hi! What subject are we tackling today?",
            "Greetings! Feel free to ask me any academic doubt."
        ],
        default: [
            "I'm an early version of the AI Tutor. Could you rephrase your question? Try asking about 'math', 'coding', or 'physics'.",
            "Interesting question! Currently, my focus is on Math, Science, and Coding. How can I help with those?",
            "I'm still learning! Try using keywords like 'chemistry', 'schedule', or 'math'."
        ]
    };

    // Helper: Get Current Time string
    function getCurrentTime() {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // '0' should be '12'
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return hours + ':' + minutes + ' ' + ampm;
    }

    // Helper: Scroll to bottom
    const scrollToBottom = () => {
        chatbox.scrollTo(0, chatbox.scrollHeight);
    }

    // Generate AI Response based on keywords
    const getAIResponse = (message) => {
        message = message.toLowerCase();
        
        let context = 'default';
        if (message.includes('math') || message.includes('calculus') || message.includes('algebra')) context = 'math';
        else if (message.includes('code') || message.includes('coding') || message.includes('javascript') || message.includes('bug')) context = 'coding';
        else if (message.includes('schedule') || message.includes('time') || message.includes('plan')) context = 'schedule';
        else if (message.includes('physics') || message.includes('motion') || message.includes('force')) context = 'physics';
        else if (message.includes('chemistry') || message.includes('atom') || message.includes('reaction')) context = 'chemistry';
        else if (message.includes('hi') || message.includes('hello') || message.includes('hey')) context = 'greeting';

        const responses = knowledgeBase[context];
        // Pick a random response from the matched category
        return responses[Math.floor(Math.random() * responses.length)];
    }

    // 3. Create Message Element (HTML)
    const createChatLi = (message, className, isTyping = false) => {
        const chatLi = document.createElement("li");
        chatLi.classList.add("chat", className);
        
        const timestamp = getCurrentTime();
        
        let chatContent = "";
        
        if (className === "outgoing") {
            chatContent = `
                <div class="chat-content">
                    <div>
                        <p>${message}</p>
                        <div class="chat-timestamp">${timestamp}</div>
                    </div>
                </div>`;
        } else {
            // Incoming (AI)
            const contentHTML = isTyping 
                ? `<div class="typing-indicator">
                     <div class="typing-dot"></div>
                     <div class="typing-dot"></div>
                     <div class="typing-dot"></div>
                   </div>`
                : `<p>${message}</p>`;

            chatContent = `
                <div class="chat-content">
                    <div class="chat-icon"><i class="fa-solid fa-robot"></i></div>
                    <div>
                        ${contentHTML}
                        ${!isTyping ? `<div class="chat-timestamp">${timestamp}</div>` : ''}
                    </div>
                </div>`;
        }
        
        chatLi.innerHTML = chatContent;
        return chatLi;
    }

    // 4. Handle Sending Messages
    const handleChat = () => {
        const userMessage = chatInput.value.trim();
        if (!userMessage) return;

        // Clear input area and hide button
        chatInput.value = "";
        sendChatBtn.classList.remove('active');
        chatInput.style.height = '45px'; // Reset height

        // Append user message
        chatbox.appendChild(createChatLi(userMessage, "outgoing"));
        scrollToBottom();

        // Display "Typing..." animation
        const incomingChatLi = createChatLi("", "incoming", true);
        chatbox.appendChild(incomingChatLi);
        scrollToBottom();

        // Simulate network delay for AI response (Step 7)
        setTimeout(() => {
            const aiResponse = getAIResponse(userMessage);
            const typingIndicator = incomingChatLi.querySelector(".typing-indicator");
            
            // Replace typing indicator with actual text
            const textHTML = `
                <p>${aiResponse}</p>
                <div class="chat-timestamp">${getCurrentTime()}</div>
            `;
            typingIndicator.outerHTML = textHTML;
            scrollToBottom();
            
        }, 1200); // 1.2 second delay simulation
    }

    // 5. Input Auto-resize text area and toggle Send Button
    chatInput.addEventListener("input", () => {
        // Show send icon if there's text
        if (chatInput.value.trim().length > 0) {
            sendChatBtn.classList.add('active');
        } else {
            sendChatBtn.classList.remove('active');
        }
    });

    // Enter key to send message (Shift+Enter for new line)
    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey && window.innerWidth > 800) {
            e.preventDefault();
            handleChat();
        }
    });

    // 6. Event Listeners for UI
    sendChatBtn.addEventListener("click", handleChat);
    
    // Toggle Chat window Open/Close
    chatbotToggler.addEventListener("click", () => document.body.classList.toggle("show-chatbot"));
    closeBtn.addEventListener("click", () => document.body.classList.remove("show-chatbot"));
    
    // Clear Chat functionality
    clearBtn.addEventListener("click", () => {
        if(confirm("Are you sure you want to clear the chat history?")) {
            // Keep only the first welcome message
            const welcomeMsg = chatbox.firstElementChild.outerHTML;
            chatbox.innerHTML = welcomeMsg;
        }
    });
});
