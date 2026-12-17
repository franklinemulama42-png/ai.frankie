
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

    if (
        !promptInput ||
        !generateButton ||
        !videoStyle ||
        !videoRatio ||
        !videoQuality ||
        !videoDuration ||
        !previewContent ||
        !previewStatus ||
        !previewScreen
    ) {
        console.error("Video creator elements could not be found.");
        return;
    }

    // Character counter

    function updateCharacterCount() {
        if (characterCount) {
            characterCount.textContent =
                promptInput.value.length + " / 3000";
        }
    }

    promptInput.addEventListener("input", updateCharacterCount);

    updateCharacterCount();

    // Update preview aspect ratio

    videoRatio.addEventListener("change", function () {

        const ratio = videoRatio.value;

        previewScreen.style.aspectRatio =
            ratio.replace(":", " / ");

    });

    // Save project to browser storage

    function saveProject(settings) {

        try {

            const savedProjects =
                localStorage.getItem("franklineAIProjects");

            const projects = savedProjects
                ? JSON.parse(savedProjects)
                : [];

            if (!Array.isArray(projects)) {
                throw new Error("Invalid project storage format.");
            }

            const project = {

                id: Date.now().toString() +
                    Math.random().toString(36).slice(2),

                title: settings.prompt.substring(0, 50),

                prompt: settings.prompt,

                style: settings.style,

                aspectRatio: settings.aspectRatio,

                quality: settings.quality,

                duration: settings.duration,

                createdAt: new Date().toISOString()

            };

            projects.unshift(project);

            localStorage.setItem(
                "franklineAIProjects",
                JSON.stringify(projects)
            );

            return true;

        } catch (error) {

            console.error("Project could not be saved:", error);

            return false;

        }

    }

    // Prepare video production request

    generateButton.addEventListener("click", function () {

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

        console.log(
            "Video production request:",
            videoSettings
        );

        generateButton.disabled = true;
        generateButton.textContent = "Saving Project...";

        const saved = saveProject(videoSettings);

        if (saved) {

            previewStatus.textContent = "PROJECT SAVED";

            previewContent.innerHTML = `
                <div class="preview-mark">F</div>
                <h3>Project saved successfully.</h3>
                <p>
                    Your prompt and video settings have been
                    saved to your Project Library.
                </p>
                <p>
                    Your video is not generated yet.
                    The AI video engine is not connected.
                </p>
            `;

        } else {

            previewStatus.textContent = "SAVE FAILED";

            previewContent.innerHTML = `
                <h3>Project could not be saved.</h3>
                <p>
                    Check your browser storage settings
                    and try again.
                </p>
            `;

        }

        generateButton.disabled = false;
        generateButton.textContent = "Generate Video";

    });

});
