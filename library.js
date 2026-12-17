
document.addEventListener("DOMContentLoaded", function () {
    const projectList = document.getElementById("projectList");
    const emptyLibrary = document.getElementById("emptyLibrary");

    function getProjects() {
        try {
            const saved = localStorage.getItem("franklineAIProjects");
            const projects = saved ? JSON.parse(saved) : [];

            return Array.isArray(projects) ? projects : [];
        } catch (error) {
            console.error("Could not load projects:", error);
            return [];
        }
    }

    function displayProjects() {
        const projects = getProjects();

        projectList.innerHTML = "";

        if (projects.length === 0) {
            emptyLibrary.style.display = "block";
            return;
        }

        emptyLibrary.style.display = "none";

        projects.forEach(function (project) {
            const card = document.createElement("article");
            card.style.cssText = `
                padding: 20px;
                margin-bottom: 15px;
                border: 1px solid rgba(255,255,255,0.12);
                border-radius: 10px;
                background: rgba(255,255,255,0.03);
            `;

            const title = document.createElement("h3");
            title.textContent = project.title || "Untitled Project";

            const prompt = document.createElement("p");
            prompt.textContent = project.prompt || "No prompt saved.";
            prompt.style.cssText = "margin: 12px 0; opacity: 0.7;";

            const date = document.createElement("small");
            date.textContent = project.createdAt
                ? new Date(project.createdAt).toLocaleString()
                : "Date unavailable";

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "Delete Project";
            deleteButton.style.cssText = `
                display: block;
                margin-top: 15px;
                padding: 9px 14px;
                border: 1px solid #d62828;
                border-radius: 6px;
                background: transparent;
                color: white;
                cursor: pointer;
            `;

            deleteButton.addEventListener("click", function () {
                const confirmed = window.confirm(
                    "Are you sure you want to delete this project?"
                );

                if (!confirmed) return;

                const updatedProjects = getProjects().filter(function (item) {
                    return item.id !== project.id;
                });

                localStorage.setItem(
                    "franklineAIProjects",
                    JSON.stringify(updatedProjects)
                );

                displayProjects();
            });

            card.appendChild(title);
            card.appendChild(prompt);
            card.appendChild(date);
            card.appendChild(deleteButton);

            projectList.appendChild(card);
        });
    }

    displayProjects();
});
