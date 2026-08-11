const eventSeries = {
    bootcamp: {
        type: "Leadership development",
        title: "EBE Council Leadership Training Bootcamp",
        description: "An annual leadership programme strengthening strategy, ethical governance, teamwork and collaboration across FEBE school councils.",
        image: "../assets/images/events/covers/leadership-bootcamp-cover.jpg",
        editions: [
            {
                year: "2025",
                month: "March",
                status: "Completed",
                summary: "The first faculty-wide school-council leadership bootcamp brought FEBE student leaders together for strategic planning, team building and values-led governance.",
                image: "../assets/images/events/Bootcamp.jpg",
                imageAlt: "Official 2025 EBE Council Leadership Training Bootcamp cover",
                highlights: [
                    "Leadership workshops and training sessions",
                    "Team-building activities and exercises",
                    "Strategic planning for student-council initiatives",
                    "Networking with faculty and industry leaders"
                ],
                link: "bootcamp.html"
            },
            {
                year: "2026",
                month: "March",
                status: "Completed",
                summary: "The second annual bootcamp united leaders from all seven EBE school councils for faculty-wide strategic planning, student-support development, leadership reflection and team building.",
                image: "../assets/images/events/bootcamp-2026/cover-photo.jpg",
                imageAlt: "EBE school-council leaders taking part in the 2026 leadership bootcamp",
                highlights: [
                    "Faculty-wide strategic planning across seven school councils",
                    "Leadership legacy, collaboration and impact",
                    "Student wellbeing and the L.I.S.T.E.N support framework",
                    "Outdoor team-building and relationship development"
                ],
                link: "bootcamp-2026.html"
            }
        ]
    },
    sports: {
        type: "Student life",
        title: "EBE Sports Festival",
        description: "A faculty-wide celebration of teamwork, wellness, school spirit and friendly competition across the seven schools.",
        image: "../assets/images/events/covers/sports-festival-cover.jpg",
        editions: [
            {
                year: "2025",
                month: "August",
                status: "Completed",
                summary: "The 2025 festival brought students together through competitive and recreational sporting activities, strengthening connections across FEBE.",
                image: "../assets/images/events/EBESportsDay.jpg",
                imageAlt: "Official 2025 EBE Sports Festival cover",
                highlights: [
                    "A variety of student sports competitions",
                    "Team-building activities across the faculty",
                    "Sportsmanship and fair-play engagement",
                    "Connections between students from the seven schools"
                ],
                link: "sports-festival.html"
            },
            { year: "2026", month: "To be confirmed", status: "Planning", summary: "The 2026 faculty edition is awaiting an approved programme. Confirmed activities and media will be added here when released." }
        ]
    },
    "womens-day": {
        type: "Community & inclusion",
        title: "EBE Women's Day Celebration",
        description: "A platform celebrating women in engineering and the built environment through recognition, dialogue and community.",
        image: "../assets/images/events/covers/womens-day-cover.jpg",
        editions: [
            {
                year: "2025",
                month: "August",
                status: "Completed",
                summary: "The 2025 celebration recognised the contribution and experience of women across FEBE and created space for connection and conversation.",
                image: "../assets/images/events/EBEWOMENDAY.jpg",
                imageAlt: "Official 2025 EBE Women's Day Celebration cover",
                highlights: [
                    "Empowerment workshops and discussions",
                    "Advocacy and panel conversations",
                    "Recognition of women across FEBE",
                    "Networking with faculty and industry leaders"
                ],
                link: "womens-day.html"
            },
            { year: "2026", month: "To be confirmed", status: "Planning", summary: "The 2026 programme has not yet been confirmed. Speakers, activities and event media will be added once approved." }
        ]
    },
    "energy-indaba": {
        type: "Industry engagement",
        title: "Wits Energy Indaba",
        description: "Connecting students, academics and industry voices to explore South Africa's evolving energy landscape.",
        image: "../assets/images/events/covers/energy-indaba-cover.jpg",
        editions: [
            {
                year: "2025",
                month: "September",
                status: "Completed",
                summary: "The 2025 Indaba created a multidisciplinary platform for energy dialogue, professional exposure and engagement with industry perspectives.",
                image: "../assets/images/events/EBESCENERGYIND.jpg",
                imageAlt: "Official 2025 Wits Energy Indaba cover",
                highlights: [
                    "Keynote contributions from energy and industry leaders",
                    "Panel discussions on sustainable-energy policy",
                    "Renewable-energy technology engagement",
                    "Networking with academics and industry professionals"
                ],
                link: "energy-indaba.html"
            },
            { year: "2026", month: "To be confirmed", status: "Planning", summary: "The next edition is awaiting confirmation. Its theme, contributors and programme will be published here when available." }
        ]
    }
};

const requestedEvent = new URLSearchParams(window.location.search).get("event");
const series = eventSeries[requestedEvent] || eventSeries.bootcamp;

document.title = `${series.title} | FEBESC Event Editions`;
document.getElementById("series-type").textContent = series.type;
document.getElementById("series-title").textContent = series.title;
document.getElementById("series-description").textContent = series.description;

const seriesImage = document.getElementById("series-image");
seriesImage.src = series.image;
seriesImage.alt = `${series.title} cover photograph`;

const editionButtons = document.getElementById("series-editions");
const editionDetail = document.getElementById("edition-detail");

function showEdition(edition, button) {
    document.querySelectorAll(".edition-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const highlights = edition.highlights?.length
        ? `<div class="edition-highlights">
            <h4>Event highlights</h4>
            <ul>${edition.highlights.map(highlight => `<li>${highlight}</li>`).join("")}</ul>
        </div>`
        : "";
    const editionImage = edition.image
        ? `<img class="edition-cover" src="${edition.image}" alt="${edition.imageAlt || `${series.title} ${edition.year} cover`}">`
        : "";
    editionDetail.innerHTML = `
        <div class="edition-detail-layout ${editionImage ? "has-cover" : ""}">
            ${editionImage}
            <div class="edition-detail-copy">
                <p class="section-kicker">${edition.status}</p>
                <h3>${series.title} ${edition.year}</h3>
                <p class="edition-month"><i class="far fa-calendar" aria-hidden="true"></i> ${edition.month}</p>
                <p class="edition-summary">${edition.summary}</p>
                ${highlights}
                ${edition.link ? `<a class="btn-primary" href="${edition.link}">View all ${edition.year} highlights and media <i class="fas fa-arrow-right" aria-hidden="true"></i></a>` : `<p class="edition-pending"><i class="fas fa-circle-info" aria-hidden="true"></i> Detailed content will be added after the programme is officially confirmed.</p>`}
            </div>
        </div>
    `;
}

series.editions.forEach((edition, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "edition-button";
    button.innerHTML = `<strong>${edition.year}</strong><span>${edition.month}</span><small>${edition.status}</small>`;
    button.addEventListener("click", () => showEdition(edition, button));
    editionButtons.appendChild(button);
    if (index === 0) showEdition(edition, button);
});
