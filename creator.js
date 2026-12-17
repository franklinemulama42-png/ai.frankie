
/* =====================================
   FRANKLINE AI STUDIO
   VIDEO CREATOR ENGINE
===================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const promptInput = document.getElementById("videoPrompt");
    const characterCount = document.getElementById("characterCount");
    const generateButton = document.getElementById("generateButton");

    const videoStyle = document.getElementById("videoStyle");
    const videoRatio = document.getElementById("videoRatio");
    const videoQuality = document.getElementById("videoQuality");
    const videoDuration = document.getElementById("videoDuration");

    const previewContent = document.getElementById("previewContent");
    const previewStatus = document.getElementById("previewStatus");
    const previewScreen = document.getElementById("previewScreen");

    if (!promptInput || !generateButton) {
        console.error("Video creator elements could not be found.");
        return;
    }

    // Character counter

    promptInput.addEventListener("input", function () {

        characterCount.textContent =
            promptInput.value.length + " / 3000";

    });

    // Update preview aspect ratio

    videoRatio.addEventListener("change", function () {

        const ratio = videoRatio.value;

        previewScreen.style.aspectRatio = ratio.replace(":", " / ");

    });

    // Generate video request

    generateButton.addEventListener("click", async function () {

        const prompt = promptInput.value.trim();

        if (!prompt) {

            previewStatus.textContent = "PROMPT REQUIRED";

            previewContent.innerHTML = `
                <h3>Enter a video description.</h3>
                <p>Describe the video you want to create first.</p>
            `;

            promptInput.focus();

            return;
        }

        const videoSettings = {

            prompt: prompt,

            style: videoStyle.value,

            aspectRatio: videoRatio.value,

            quality: videoQuality.value,

            duration: Number(videoDuration.value)

        };

        console.log("Video production request:", videoSettings);

        // AI generation is not connected yet.

        generateButton.disabled = true;

        generateButton.textContent = "Preparing Request...";

        previewStatus.textContent = "ENGINE NOT CONNECTED";

        previewContent.innerHTML = `
            <div class="preview-mark">F</div>
            <h3>Production request prepared.</h3>
            <p>
                Your settings have been validated.
                Connect an AI video engine to generate your video.
            </p>
        `;

        generateButton.disabled = false;

        generateButton.textContent = "Generate Video";

    });

});
