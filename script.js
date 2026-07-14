function renderExperience(experience) {
  const list = document.getElementById("experience-list");
  if (!list) return;

  list.innerHTML = experience.map(job => `
    <div class="exp-item">
      <div class="exp-time">${job.time}</div>
      <div>
        <p class="exp-role">${job.role}</p>
        <p class="exp-org">${job.org} <span class="place">— ${job.place}</span></p>
        <ul class="exp-bullets">
          ${job.bullets.map(bullet => `<li>${bullet}</li>`).join("")}
        </ul>
      </div>
    </div>
  `).join("");
}

function renderPanel(track, data) {
  const panel = document.getElementById(`panel-${track}`);
  if (!panel || !data) return;

  panel.style.setProperty("--accent", data.accent);
  panel.style.setProperty("--accent-soft", data.accentSoft);

  panel.innerHTML = `
    <div class="block">
      <h3 class="block-title">Projects</h3>

      <div class="proj-grid">
        ${data.projects.map(project => `
          <div class="proj-card">
            <div class="proj-top">
              <p class="proj-name">${project.name}</p>
              <span class="proj-tag">${project.tag}</span>
            </div>

            <p class="proj-stack">${project.stack}</p>

            <ul class="proj-bullets">
              ${project.bullets.map(bullet => `<li>${bullet}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="block">
      <h3 class="block-title">Skills & Tools</h3>

      <div class="skill-groups">
        ${data.skills.map(group => `
          <div class="skill-group">
            <p class="skill-group-name">${group.group}</p>

            <div class="skill-pills">
              ${group.items.map(skill => `<span class="skill-pill">${skill}</span>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

const tabbar = document.querySelector(".tabbar");
const tabButtons = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const indicator = document.querySelector(".tab-indicator");

function init(cvData) {

  function moveIndicator(button) {
    if (!button) return;

    const bar = tabbar.getBoundingClientRect();
    const rect = button.getBoundingClientRect();

    indicator.style.width = `${rect.width}px`;
    indicator.style.transform = `translateX(${rect.left - bar.left}px)`;
    indicator.style.background = cvData[button.dataset.tab].accent;
  }

  function activateTab(track) {
    const activeButton = document.querySelector(`.tab[data-tab="${track}"]`);

    tabButtons.forEach(button =>
      button.setAttribute("aria-selected", button === activeButton)
    );

    panels.forEach(panel =>
      panel.hidden = panel.id !== `panel-${track}`
    );

    moveIndicator(activeButton);
  }

  tabButtons.forEach(button =>
    button.addEventListener("click", () => activateTab(button.dataset.tab))
  );

  window.addEventListener("resize", () => {
    moveIndicator(document.querySelector('.tab[aria-selected="true"]'));
  });

  document.querySelectorAll(".role-tag").forEach(tag => {
    tag.addEventListener("click", () => {
      activateTab(tag.dataset.track);
      tabbar.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  activateTab("security");
}

async function loadCV() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Couldn't load data.");
    }

    const data = await response.json();

    renderExperience(data.EXPERIENCE);

    renderPanel("security", data.CV_DATA.security);
    renderPanel("software", data.CV_DATA.software);
    renderPanel("ai", data.CV_DATA.ai);

    init(data.CV_DATA);

  } catch (error) {
    console.error(error);

    const list = document.getElementById("experience-list");
    if (list) {
      list.innerHTML = "<p>Couldn't load CV content.</p>";
    }
  }
}

loadCV();