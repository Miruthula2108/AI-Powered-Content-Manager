function generateContent() {
    let topic = document.getElementById("topic").value;

    if (topic === "") {
        alert("Please enter a content topic.");
        return;
    }

    let content =
`Artificial Intelligence is transforming the way we create and manage content.

Topic: ${topic}

This content highlights the importance of ${topic} in today's digital world. AI helps generate ideas, improve productivity, automate repetitive tasks, and enhance content quality for blogs, websites, and social media.

With AI-powered tools, users can create engaging, informative, and well-structured content in less time while maintaining consistency and accuracy.`;

    document.getElementById("content").value = content;
}

function generateSummary() {
    document.getElementById("summary").innerText =
    "AI helps create high-quality content quickly, improving productivity and content management.";
}

function generateHashtags() {
    let topic = document.getElementById("topic").value.replace(/\s+/g, "");

    document.getElementById("hashtags").innerText =
    "#" + topic + " #AI #ContentCreation #DigitalMarketing #Innovation";
}

function clearContent() {
    document.getElementById("topic").value = "";
    document.getElementById("content").value = "";
    document.getElementById("summary").innerText = "";
    document.getElementById("hashtags").innerText = "";
}