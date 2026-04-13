$(document).ready(function () {

    const replies = [
        "That’s really interesting 😄",
        "Tell me more about that!",
        "Hmm… I like your thinking 🤔",
        "That sounds like a great idea 💡",
        "Let me explain that simply 👇"
    ];

    function getTime() {
        return new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    }

    function getSmartReply(text) {
        text = text.toLowerCase();

        if (text.includes("hello") || text.includes("hi")) {
            return "Hey there! 😊 Nice to meet you!";
        }
        if (text.includes("joke")) {
            return "Why do Java developers wear glasses? 👉 Because they don’t C# 😆";
        }
        if (text.includes("study")) {
            return "📚 Try studying in short focused sessions. It works really well!";
        }
        if (text.includes("sad")) {
            return "Hey… it’s okay 💙 Take a deep breath. You got this.";
        }

        return replies[Math.floor(Math.random() * replies.length)];
    }

    function typeText(element, text) {
        let i = 0;
        element.text("");

        function typing() {
            if (i < text.length) {
                element.text(element.text() + text.charAt(i));
                i++;
                setTimeout(typing, 15);
            }
        }
        typing();
    }

    function addMessage(text, sender, typing = false) {
        let time = getTime();

        let message = $(`
            <div class="message ${sender}">
                <small>${time}</small><br>
                <span class="msg"></span>
            </div>
        `);

        $("#chat-box").append(message);

        if (typing) {
            typeText(message.find(".msg"), text);
        } else {
            message.find(".msg").text(text);
        }

        scrollToBottom();
    }

    function scrollToBottom() {
        $("#chat-box").animate({
            scrollTop: $("#chat-box")[0].scrollHeight
        }, 300);
    }

    function sendMessage() {
        let text = $("#messageInput").val().trim();
        if (text === "") return;

        addMessage(text, "user");
        $("#messageInput").val("");

        $("#typing").removeClass("d-none");

        let delay = Math.random() * 1000 + 800;

        setTimeout(() => {
            $("#typing").addClass("d-none");

            let reply = getSmartReply(text);
            addMessage(reply, "ai", true);

        }, delay);
    }

    // Button click
    $("#sendBtn").click(sendMessage);

    // Enter key
    $("#messageInput").keypress(function (e) {
        if (e.which === 13 && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Auto resize textarea
    $("#messageInput").on("input", function () {
        this.style.height = "auto";
        this.style.height = this.scrollHeight + "px";
    });

});