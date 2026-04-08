// File input previews - click on preview triggers file input
document.getElementById("resume-preview").addEventListener("click", function () {
    document.getElementById("resume").click();
});

document.getElementById("jd-preview").addEventListener("click", function () {
    document.getElementById("jd").click();
});

document.getElementById("resume").addEventListener("change", function () {
    const preview = document.getElementById("resume-preview");
    const nameEl = preview.querySelector(".file-name");
    if (this.files.length > 0) {
        nameEl.textContent = this.files[0].name;
        preview.classList.add("has-file");
    } else {
        nameEl.textContent = "Choose file...";
        preview.classList.remove("has-file");
    }
});

document.getElementById("jd").addEventListener("change", function () {
    const preview = document.getElementById("jd-preview");
    const nameEl = preview.querySelector(".file-name");
    if (this.files.length > 0) {
        nameEl.textContent = this.files[0].name;
        preview.classList.add("has-file");
    } else {
        nameEl.textContent = "Choose file...";
        preview.classList.remove("has-file");
    }
});

// Animate score number counting up
function animateScore(target) {
    const el = document.getElementById("score");
    let current = 0;
    const step = Math.max(1, Math.floor(target / 40));
    const interval = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        el.textContent = current + "%";
    }, 25);
}

// Set score color class
function setScoreColor(score) {
    const circle = document.getElementById("scoreCircle");
    circle.classList.remove("score-high", "score-medium", "score-low");
    if (score >= 70) {
        circle.classList.add("score-high");
    } else if (score >= 40) {
        circle.classList.add("score-medium");
    } else {
        circle.classList.add("score-low");
    }
}

// Animate ring progress
function setRingProgress(percent) {
    const ring = document.querySelector(".score-ring-progress");
    const circumference = 326.73;
    const offset = circumference - (percent / 100) * circumference;
    ring.style.strokeDashoffset = offset;
}

// Create skill tag element
function createSkillTag(skill, type, delay) {
    const tag = document.createElement("span");
    tag.className = "skill-tag " + type;
    tag.textContent = skill;
    tag.style.animationDelay = delay + "ms";
    return tag;
}

// Render results
function renderResults(data) {
    // Score
    const score = data.match_score;
    animateScore(score);
    setScoreColor(score);
    setRingProgress(score);

    // Matching skills
    const matchingContainer = document.getElementById("matching");
    matchingContainer.innerHTML = "";
    if (data.matching_skills.length > 0) {
        data.matching_skills.forEach(function (skill, i) {
            matchingContainer.appendChild(createSkillTag(skill, "matching", i * 60));
        });
    }

    // Missing skills
    const missingContainer = document.getElementById("missing");
    missingContainer.innerHTML = "";
    if (data.missing_skills.length > 0) {
        data.missing_skills.forEach(function (skill, i) {
            missingContainer.appendChild(createSkillTag(skill, "missing", i * 60));
        });
    }

    // Suggestions
    const suggestionsContainer = document.getElementById("suggestions");
    suggestionsContainer.innerHTML = "";
    if (data.suggestions.length > 0) {
        data.suggestions.forEach(function (s, i) {
            const li = document.createElement("li");
            li.textContent = s;
            li.style.animationDelay = (i * 80) + "ms";
            suggestionsContainer.appendChild(li);
        });
    }
}

// Main analyze function
async function analyze() {
    const resume = document.getElementById("resume").files[0];
    const jd = document.getElementById("jd").files[0];
    const role = document.getElementById("role").value;

    if (!resume || !jd || !role) {
        alert("Please fill in all fields: resume, job description, and role.");
        return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jd", jd);
    formData.append("role", role);

    document.querySelector(".score-ring-progress").style.strokeDashoffset = 326.73;

    document.getElementById("loading").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");
    document.getElementById("analyzeBtn").disabled = true;

    try {

        let response;

        // try first time
        try {
            response = await fetch("http://localhost:8000/analyze", {
                method: "POST",
                body: formData
            });
        } catch {
            // wait 1 second and retry
            await new Promise(r => setTimeout(r, 1000));

            response = await fetch("http://localhost:8000/analyze", {
                method: "POST",
                body: formData
            });
        }

        const data = await response.json();

        document.getElementById("loading").classList.add("hidden");
        document.getElementById("result").classList.remove("hidden");

        renderResults(data);

    } catch (err) {
        document.getElementById("loading").classList.add("hidden");
        alert("Server still starting... please try again.");
        console.error(err);
    }

    document.getElementById("analyzeBtn").disabled = false;
}
