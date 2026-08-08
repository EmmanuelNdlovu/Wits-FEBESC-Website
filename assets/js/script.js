// =========================================
// WITS FEBE STUDENTS' COUNCIL WEBSITE
// Main JavaScript
// =========================================


// =========================================
// HERO SLIDESHOW
// =========================================

const slides = document.querySelectorAll(".hero-slide");
let currentSlide = 0;

function showNextSlide() {

    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");

}

if (slides.length > 0) {

    // Ensure only the first slide is active
    slides.forEach(slide => slide.classList.remove("active"));
    slides[0].classList.add("active");

    // Change every 6 seconds
    setInterval(showNextSlide, 6000);

}



// =========================================
// TRANSPARENT HEADER
// =========================================

const header = document.querySelector("header");

function updateHeader() {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

// Run immediately
updateHeader();

// Update while scrolling
window.addEventListener("scroll", updateHeader);

// =========================================
// EVENT VIDEO PREVIEW & MODAL
// =========================================

// Preview videos on hover
document.querySelectorAll(".poster-container").forEach(container => {

    const video = container.querySelector(".event-video");

    if (!video) return;

    container.addEventListener("mouseenter", () => {
        video.play();
    });

    container.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });

});

// Open video in modal
function openVideo(videoSrc) {

    const modal = document.getElementById("videoModal");
    const video = document.getElementById("modalVideo");

    if (!modal || !video) return;

    video.src = videoSrc;

    modal.style.display = "flex";

    video.play();

}

// Close modal
function closeVideo() {

    const modal = document.getElementById("videoModal");
    const video = document.getElementById("modalVideo");

    if (!modal || !video) return;

    video.pause();

    video.src = "";

    modal.style.display = "none";

}

// =========================================
// GALLERY LIGHTBOX
// =========================================

const galleryModal = document.getElementById("galleryModal");
const galleryImage = document.getElementById("galleryImage");
const galleryClose = document.querySelector(".gallery-close");

document.querySelectorAll(".gallery-grid img").forEach(image => {

    image.addEventListener("click", () => {

        galleryImage.src = image.src;

        galleryModal.style.display = "flex";

    });

});

if (galleryClose) {

    galleryClose.addEventListener("click", () => {

        galleryModal.style.display = "none";

    });

}

if (galleryModal) {

    galleryModal.addEventListener("click", (e) => {

        if (e.target === galleryModal) {

            galleryModal.style.display = "none";

        }

    });

}
/*
// =========================================
// Document Lightbox for PDFs
// =========================================

    const modal = document.getElementById('pdf-modal');
    const openBtn = document.getElementById('open-pdf-btn');
    const closeBtn = document.getElementById('close-pdf-btn');

    // Open the modal when clicking the text/button
    openBtn.addEventListener('click', () => {
        modal.showModal(); // showModal() is built into HTML5 browsers
    });

    // Close the modal when clicking the X button
    closeBtn.addEventListener('click', () => {
        modal.close();
    });

    // Optional: Close the modal if they click outside the box
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.close();
        }
    });
*/

// =========================================
// Document Lightbox for PDFs
// =========================================

const pdfModal = document.getElementById('pdf-modal');
const openPdfBtn = document.getElementById('open-pdf-btn'); // Matches your link's ID
const closePdfBtn = document.getElementById('close-pdf-btn');

// Only run the listeners if the elements actually exist on the current page
if (pdfModal && openPdfBtn && closePdfBtn) {

    // Open the modal when clicking the button
    openPdfBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevents the '#' link from jumping the page
        pdfModal.showModal(); 
    });

    // Close the modal when clicking the X button
    closePdfBtn.addEventListener('click', () => {
        pdfModal.close();
    });

    // Close the modal if they click outside the box
    pdfModal.addEventListener('click', (e) => {
        if (e.target === pdfModal) {
            pdfModal.close();
        }
    });
}
// =========================================
// ANIMATED STAT COUNTERS
// =========================================

const statNumbers = document.querySelectorAll(".stat-number");

const statsObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const stat = entry.target;
        const target = +stat.dataset.target;

        let count = 0;
        const increment = Math.max(1, Math.ceil(target / 100));

        const updateCounter = () => {

            count += increment;

            if (count >= target) {

                stat.textContent = target + (stat.dataset.suffix || (target >= 100 ? "+" : ""));
                return;

            }

            stat.textContent = count;

            requestAnimationFrame(updateCounter);

        };

        updateCounter();

        observer.unobserve(stat);

    });

});

statNumbers.forEach(stat => statsObserver.observe(stat));

// =========================================
// FADE IN ON SCROLL
// =========================================

const fadeElements = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{threshold:0.15});

fadeElements.forEach(el=>fadeObserver.observe(el));

// =========================================
// BURSARY SEARCH
// =========================================

const searchInput = document.getElementById("bursarySearch");

if(searchInput){

    searchInput.addEventListener("keyup", function(){

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".bursary-card");

        cards.forEach(card=>{

            const text = card.textContent.toLowerCase();

            if(text.includes(value)){

                card.style.display="block";

            }else{

                card.style.display="none";

            }

        });

    });

}

/// ===============================
// MOBILE MENU
// ===============================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if(menuToggle){

    menuToggle.addEventListener("click", ()=>{

        nav.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if(nav.classList.contains("active")){

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        }else{

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}

document.querySelectorAll("nav a").forEach(link=>{

    link.addEventListener("click",()=>{

        nav.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});

// =========================================
// CLOSING-DATE ALERT
// =========================================

const deadlineAlert = document.querySelector(".deadline-alert");
const deadlineAlertClose = document.querySelector(".deadline-alert-close");

if (deadlineAlert && deadlineAlertClose) {
    deadlineAlertClose.addEventListener("click", () => deadlineAlert.remove());

    const bursaryMonthNumbers = {
        jan: 0,
        january: 0,
        feb: 1,
        february: 1,
        mar: 2,
        march: 2,
        apr: 3,
        april: 3,
        may: 4,
        jun: 5,
        june: 5,
        jul: 6,
        july: 6,
        aug: 7,
        august: 7,
        sep: 8,
        sept: 8,
        september: 8,
        oct: 9,
        october: 9,
        nov: 10,
        november: 10,
        dec: 11,
        december: 11
    };

    const parseBursaryDeadline = value => {
        const match = value.trim().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/i);
        if (!match) return null;

        const day = Number(match[1]);
        const month = bursaryMonthNumbers[match[2].toLowerCase()];
        const year = Number(match[3]);
        if (month === undefined) return null;

        const date = new Date(year, month, day);
        if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) {
            return null;
        }

        date.setHours(0, 0, 0, 0);
        return date;
    };

    const updateDeadlineAlert = async () => {
        try {
            const response = await fetch("bursaries.html", { cache: "no-store" });
            if (!response.ok) throw new Error("Bursary page could not be loaded");

            const bursaryPage = new DOMParser().parseFromString(await response.text(), "text/html");
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const upcoming = Array.from(bursaryPage.querySelectorAll(".bursary-card"))
                .map(card => {
                    const name = card.querySelector("h3")?.textContent.trim();
                    const dateText = card.querySelector(".fa-calendar-days")?.closest("span")?.textContent.trim();
                    const date = dateText ? parseBursaryDeadline(dateText) : null;
                    return name && date ? { name, date } : null;
                })
                .filter(bursary => bursary && bursary.date >= today)
                .sort((first, second) => first.date - second.date || first.name.localeCompare(second.name));

            if (!upcoming.length || !deadlineAlert.isConnected) return;

            const nearestTime = upcoming[0].date.getTime();
            const nearestBursaries = upcoming.filter(bursary => bursary.date.getTime() === nearestTime);
            const formattedDate = upcoming[0].date.toLocaleDateString("en-ZA", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });
            const title = deadlineAlert.querySelector(".deadline-alert-title");
            const summary = deadlineAlert.querySelector(".deadline-alert-summary");
            const list = deadlineAlert.querySelector(".deadline-alert-list");

            if (nearestBursaries.length === 1) {
                title.textContent = nearestBursaries[0].name;
                summary.textContent = `Applications close ${formattedDate}.`;
                list.hidden = true;
            } else {
                title.textContent = `${nearestBursaries.length} bursaries close on ${formattedDate}`;
                summary.textContent = "These opportunities share the nearest application deadline:";
                list.replaceChildren(...nearestBursaries.map(bursary => {
                    const item = document.createElement("li");
                    item.textContent = bursary.name;
                    return item;
                }));
                list.hidden = false;
            }

            deadlineAlert.hidden = false;
        } catch (error) {
            console.warn("The bursary deadline notice could not be updated.", error);
        }
    };

    updateDeadlineAlert();
}

// =========================================
// SCHOOL COUNCIL DETAIL DIALOG
// =========================================

const schoolData = {
    soap: {
        code: "SOAPSC",
        name: "School of Architecture & Planning",
        logo: "assets/images/Schools/SOAP.jpg",
        avatars: {
            male: "assets/images/avatars/soap-guide-male.webp",
            female: "assets/images/avatars/soap-guide-female.webp"
        },
        location: "Wits Main Campus, John Moffat Building, Second Floor",
        history: "SOAPSC represents Architecture and Planning students in academic, transformation and student-life matters. It is one of the seven school councils that make up FEBESC and brings the school's priorities into faculty-wide discussions.",
        member: "Skhombiso Mdluli — 2025/26 SOAPSC Chairperson",
        febesc: "FEBESC role: Deputy Chairperson",
        social: "https://www.instagram.com/witssoapssc/"
    },
    civil: {
        code: "CEESC",
        name: "School of Civil & Environmental Engineering",
        logo: "assets/images/Schools/Civil.jpg",
        avatars: {
            male: "assets/images/avatars/civil-guide-male.webp",
            female: "assets/images/avatars/civil-guide-female.webp"
        },
        location: "Wits Main Campus, Hillman Building",
        history: "CEESC represents Civil and Environmental Engineering students and connects them with school and faculty leadership. Through FEBESC, the council participates in shared advocacy, academic support and faculty programmes.",
        member: "John Longwe — 2025/26 CEESC Chairperson",
        febesc: "FEBESC role: Secretary",
        social: "https://www.instagram.com/witscivils/"
    },
    chmt: {
        code: "CHEMETSC",
        name: "School of Chemical & Metallurgical Engineering",
        logo: "assets/images/Schools/CHMT.jpg",
        avatars: {
            male: "assets/images/avatars/chemet-guide-male.webp",
            female: "assets/images/avatars/chemet-guide-female.webp"
        },
        location: "Wits Main Campus, Richard Ward Building",
        history: "CHEMETSC serves Chemical and Metallurgical Engineering students, raising school-specific academic and student concerns. Its chairperson also helps coordinate student representation across all seven FEBE schools.",
        member: "Welile Dlamini — 2025/26 CHEMETSC Chairperson",
        febesc: "FEBESC role: Academic Officer",
        social: "https://www.instagram.com/wits_chemet/"
    },
    cem: {
        code: "CEMSC",
        name: "School of Construction Economics & Management",
        logo: "assets/images/Schools/CEM.jpg",
        avatars: {
            male: "assets/images/avatars/cem-guide-male.webp",
            female: "assets/images/avatars/cem-guide-female.webp"
        },
        location: "Wits Main Campus, New John Moffat Building",
        history: "CEMSC represents students in Construction Economics and Management. The council contributes the school's voice to FEBESC while supporting inclusion, student development and engagement within the school.",
        member: "Orediretse Sekgaile — 2025/26 CEMSC Chairperson",
        febesc: "FEBESC role: Gender & Transformation Officer",
        social: "https://www.instagram.com/cemsc_wits/"
    },
    eie: {
        code: "EIESC",
        name: "School of Electrical & Information Engineering",
        logo: "assets/images/Schools/EIE.png",
        avatars: {
            male: "assets/images/avatars/eie-guide-male.webp",
            female: "assets/images/avatars/eie-guide-female.webp"
        },
        location: "Wits Main Campus, ARM Building, Lower Ground, ARM3",
        history: "EIESC represents Electrical and Information Engineering students, working at school level and within FEBESC. It supports communication, student advocacy and opportunities that connect learning, leadership and industry.",
        member: "Sergio Lephadi — 2025/26 EIESC Chairperson",
        febesc: "FEBESC role: Treasurer",
        social: "https://www.instagram.com/wits_eiesc/"
    },
    mia: {
        code: "MIASC",
        name: "School of Mechanical, Industrial & Aeronautical Engineering",
        logo: "assets/images/Schools/MIA.jpg",
        avatars: {
            male: "assets/images/avatars/mia-guide-male.webp",
            female: "assets/images/avatars/mia-guide-female.webp"
        },
        location: "Wits Main Campus, South-West Engineering Building, First Floor",
        history: "MIASC represents Mechanical, Industrial and Aeronautical Engineering students. Its school-level mandate feeds into FEBESC's wider work in advocacy, faculty engagement and student development.",
        member: "Khanyisani Mthimkhulu — 2025/26 MIASC Chairperson",
        febesc: "FEBESC role: Chairperson",
        social: "https://www.instagram.com/wits_mia_council/"
    },
    mining: {
        code: "MESC",
        name: "School of Mining Engineering",
        logo: "assets/images/Schools/Mining.jpg",
        avatars: {
            male: "assets/images/avatars/mining-guide-male.webp",
            female: "assets/images/avatars/mining-guide-female.webp"
        },
        location: "Wits Main Campus, ARM Building, Second Floor",
        history: "MESC represents Mining Engineering students and provides a direct link between its student community, school leadership and FEBESC. The council takes part in faculty-wide coordination and student support.",
        member: "Nkosing'bonelele Ntshangase — 2025/26 MESC Chairperson",
        febesc: "FEBESC role: Deputy Secretary",
        social: "https://www.instagram.com/wits_mesc/"
    }
};

const schoolSchedules = {
    soap: [
        { month: "February", title: "Class Representative Workshop", description: "Equips class representatives to communicate student needs and work effectively with the council." },
        { month: "February", title: "Mentorship Programme Briefing", description: "Introduces the mentoring structure and connects students to academic guidance." },
        { month: "Ongoing", title: "Free From Studio - Season 2", description: "A continuing student-centred platform focused on wellbeing, conversation and connection beyond studio work." },
        { month: "April", title: "Technical Skills Workshop", description: "Practical skills development for Architecture and Planning students." },
        { month: "April", title: "Fundraiser", description: "A student-led initiative supporting council programmes and school activities." },
        { month: "May", title: "Reality Check Series", description: "A candid engagement series addressing the realities students face in their studies and future professions." },
        { month: "May & August", title: "Link Up", description: "Social and community sessions designed to strengthen collaboration between Architecture and Planning students." },
        { month: "June", title: "Exam Distress Session", description: "Wellness support and practical coping guidance during the examination period." },
        { month: "July-October", title: "SoAP Collaborative City Challenge", description: "An interdisciplinary challenge launched in July and concluded with a finale and awards in October." },
        { month: "September", title: "Faculty Sports Day", description: "School participation in a faculty-wide programme promoting teamwork and community." },
        { month: "November", title: "Academic Dinner", description: "Recognises academic effort and closes the year by celebrating the SoAP student community." }
    ],
    civil: [
        { month: "March", title: "Civil Connect Drive", description: "A social-media engagement drive connecting CEESC with more Civil and Environmental Engineering students." },
        { month: "February", title: "Welcome Day", description: "A three-day welcome programme introducing first- and second-year students to Hillman and their school community." },
        { month: "Block 2", title: "Games Night", description: "A joint Civil and CHEMET social event building student connection through games and friendly competition." },
        { month: "Block 3", title: "Closing Party - Civil Braai", description: "A closing social that strengthens peer bonding and interaction across the school." },
        { month: "Block 1", title: "Subcommittee Team Building", description: "A team-building session helping the subcommittee work collaboratively and understand its responsibilities." },
        { month: "Every Semester", title: "Site Visit", description: "Practical industry exposure connecting classroom learning with civil engineering projects and workplaces." },
        { month: "Blocks 1-3", title: "Industry Panel Discussion Series", description: "Industry conversations giving students insight into professional pathways, practice and expectations." },
        { month: "End of Block 1", title: "Academic and Mental Health Talk", description: "An academic-support and wellbeing conversation before a demanding period of the semester." },
        { month: "Blocks 2-3 / June", title: "Community Outreach", description: "Community-focused volunteering and service initiatives, including activity during the June vacation." },
        { month: "Continuous", title: "Pad Drive", description: "An ongoing collection and support initiative improving access to essential menstrual products." },
        { month: "February-November", title: "Study Hub", description: "A year-long collaborative academic space supporting study, peer learning and preparation." },
        { month: "January", title: "Council Regalia", description: "Council-branded clothing supporting visibility, identity and accessibility of student representatives." },
        { month: "Every Wednesday", title: "Civil Wednesday", description: "A recurring school-community activation strengthening Civil identity and student participation." },
        { month: "Before June & November Exams", title: "Success Kit", description: "Exam-period academic and wellbeing resources helping students prepare for assessments." },
        { month: "End of Block 2", title: "School Regalia", description: "School-branded merchandise promoting pride and belonging among Civil students." },
        { month: "Blocks 2-3", title: "Mental Wellness Campaign", description: "A student wellbeing campaign encouraging support-seeking, healthy habits and open conversation." },
        { month: "Every Semester", title: "Alumni Events", description: "Engagements connecting current students with Civil alumni, their experiences and professional networks." },
        { month: "As Needed", title: "Peer Assistance and Senior Tutoring", description: "Senior-student academic assistance offered when learners need clarification on difficult concepts." }
    ],
    chmt: [
        { month: "Semester 1 - Week 1", title: "Welcome Days", description: "Two consecutive onboarding events: one for first- and second-year students and one for third- and fourth-year students." },
        { month: "Semester 1 - Weekly", title: "Bonded Minds Sessions", description: "Collaborative evening learning sessions, primarily for first years but open to all years, building peer learning and mentorship." },
        { month: "Each Block", title: "Meetings with the Head of School", description: "Lunchtime engagements to raise student issues, share updates and align school and student priorities." },
        { month: "Semester 2 - Block 4", title: "Elective Guidance Session", description: "Helps third-year students make informed fourth-year elective choices." },
        { month: "Before June & November Exams", title: "Exam Support Packages", description: "Academic resources and student-support packages provided ahead of examinations." },
        { month: "Twice Per Semester", title: "Student Development Skills", description: "Financial literacy and engineering entrepreneurship sessions supporting responsible money management and alternative career pathways." },
        { month: "Semester 1 & 2", title: "Industry Visits", description: "Workplace exposure for third- and fourth-year students, subject to company access and available funding." },
        { month: "Semester 1 - Block 2", title: "Graduate Career Networking", description: "Connects senior students with recent alumni working in engineering, consulting, finance and related sectors." },
        { month: "Semester 2 - Block 3", title: "Inter-School Panel Discussion", description: "A cross-faculty conversation with industry panellists focused on CHEMET skills, innovation and career exposure." },
        { month: "Semester 2 - Early Block 4", title: "CHEMET Awards Ceremony", description: "Recognises achievement in academics, sport, culture, talent and student leadership." },
        { month: "All Year", title: "Face of CHEMET", description: "A social-media storytelling competition encouraging students to vlog and share their CHEMET experience." },
        { month: "Major Match Days", title: "Football Match Screenings", description: "Community screenings of major Premier League and World Cup matches, also supporting fundraising." },
        { month: "End of Block 2", title: "Joint Games Night", description: "A social evening with MIA, EIE and CHEMET students after assessments." },
        { month: "Semester 1 - Week 1 or 2", title: "Donation Drive", description: "Collects toiletries and food for students experiencing need." },
        { month: "Block 4", title: "Gala Dinner", description: "A formal farewell event supported by a dedicated fourth-year student committee." }
    ],
    cem: [
        { month: "January", title: "Gateway to Success Programme", description: "A two-day transition and preparation programme for first-year students." },
        { month: "February", title: "First-Year Braai", description: "A welcoming social event helping first years build connections within CEM." },
        { month: "March", title: "Accreditation Event", description: "An engagement supporting student awareness of programme accreditation and professional standards." },
        { month: "April & September", title: "Industry Site Visits", description: "Two planned visits providing practical exposure to construction, property and management environments." },
        { month: "April", title: "High School Academic Outreach", description: "An academic outreach initiative introducing prospective learners to CEM pathways." },
        { month: "To Be Confirmed", title: "Career Fair & Career Day", description: "Connects students with professional pathways, employers and development opportunities." },
        { month: "To Be Confirmed", title: "Office Visit", description: "Provides workplace exposure and insight into professional office practice." },
        { month: "May", title: "Academic and Gala Dinner", description: "Celebrates student achievement and strengthens the CEM community." },
        { month: "July & October", title: "First-Year Academic and Wellness Check-In", description: "Two structured check-ins supporting first-year academic progress and wellbeing." },
        { month: "To Be Confirmed", title: "Property Auction", description: "An interactive property-focused initiative linked to the school's professional disciplines." },
        { month: "August", title: "Amazing Race", description: "A collaborative social challenge promoting teamwork and student connection." },
        { month: "September", title: "Spring Day Fundraiser", description: "A spring community event raising funds for student council activities." }
    ],
    eie: [
        { month: "January-February", title: "Strategic Planning Bootcamp", description: "Develops council leadership, ethical governance, collaboration and a coordinated faculty and school plan." },
        { month: "Each Study Break", title: "Academic Support Bootcamps", description: "Focused support for Software Development and Signals courses through tutors, lecturers and peer learning." },
        { month: "March-November", title: "Peer-to-Peer Mentorship", description: "Pairs junior students with trained senior mentors for academic guidance, time management and university adjustment." },
        { month: "February-November", title: "Food Bank and Pad Drive", description: "Confidential food and hygiene support for financially constrained EIE students." },
        { month: "Mid-Year & Study Breaks", title: "Industry Site Visits", description: "Introduces students to professional engineering workplaces, innovation and industry culture." },
        { month: "March & August", title: "Games Night and Community Social", description: "Inclusive social evenings offering connection and stress relief across all years of study." },
        { month: "February & August", title: "Emotional and Wellness Seminars", description: "Sessions on resilience, academic pressure, support services, inclusion and emotional balance." },
        { month: "February", title: "Hearts & Conversations", description: "A dialogue on healthy relationships, wellness and personal development with student activities and guest speakers." },
        { month: "April", title: "EIE Academic Awards", description: "Recognises outstanding academic performance, leadership, innovation and contributions by students and staff." },
        { month: "All Year", title: "EIE Football Club", description: "A school football programme supporting physical wellness, school spirit and university competition." },
        { month: "All Year", title: "EIE Regalia", description: "Affordable school-branded merchandise promoting identity and pride." },
        { month: "July", title: "EIE Sports Day", description: "Recreational and competitive activities promoting teamwork, wellness and inter-year community." },
        { month: "November", title: "EIE Graduation Ball", description: "A formal celebration of final-year achievement and the graduating community." },
        { month: "All Year", title: "Grad Ready Programme", description: "Ongoing industry-readiness programme exposing students to professional pathways, workplace expectations and possible careers after graduation." }
    ],
    mia: [
        { month: "October-December", title: "The Math & Science Buddy Programme", description: "Helps excluded university students fulfil tutoring requirements for readmission by connecting them with high schools and learners who need tutoring." },
        { month: "July", title: "CAD Bootcamp", description: "A three-day practical workshop reinforcing core computer-aided design principles." },
        { month: "July-October", title: "ADU Dynamics Practical Sessions", description: "Bi-weekly guided sessions strengthening applied mechanics understanding." },
        { month: "May-August", title: "Industry Insight Series", description: "Office talks, site visits and life-after-university sessions with engineers, alumni and professional partners." },
        { month: "March-October", title: "Engineering Eats", description: "A donation-supported food initiative assisting students facing financial hardship." },
        { month: "April-November", title: "Academic Excellence Network", description: "Weekly study hubs, monthly mentorship, impact talks and a gala dinner with academic recognition." },
        { month: "February-October", title: "Mind Matters", description: "Year-long social support including sports, the MIA x EIE Games Night and regular mental-wellness activities." }
    ],
    mining: []
};

Object.entries(schoolSchedules).forEach(([key, events]) => {
    schoolData[key].events = events;
});

const schoolDialog = document.getElementById("school-dialog");
const schoolDialogClose = document.querySelector(".school-dialog-close");

document.querySelectorAll(".school-card[data-school]").forEach(card => {
    card.addEventListener("click", () => {
        const school = schoolData[card.dataset.school];
        if (!school || !schoolDialog) return;

        document.getElementById("school-dialog-code").textContent = school.code;
        document.getElementById("school-dialog-title").textContent = school.name;
        document.getElementById("school-dialog-history").textContent = school.history;
        document.getElementById("school-dialog-member").innerHTML = `<strong>${school.member}</strong>`;
        document.getElementById("school-dialog-febesc").textContent = school.febesc;

        const guide = document.getElementById("school-guide");
        const maleGuide = document.getElementById("school-guide-avatar-male");
        const femaleGuide = document.getElementById("school-guide-avatar-female");
        maleGuide.src = school.avatars.male;
        maleGuide.alt = `Male animated cartoon campus guide for ${school.code}`;
        femaleGuide.src = school.avatars.female;
        femaleGuide.alt = `Female animated cartoon campus guide for ${school.code}`;
        document.getElementById("school-guide-greeting").textContent = `Hi! We are your ${school.code} campus guides.`;
        document.getElementById("school-guide-message").textContent = school.location.includes("confirmed")
            ? "This council's office details have not been confirmed yet. Follow the council for the latest directions."
            : `You can find the ${school.code} office here:`;
        document.getElementById("school-guide-location").textContent = school.location;
        guide.classList.remove("is-speaking");
        void guide.offsetWidth;
        guide.classList.add("is-speaking");

        const eventsContainer = document.getElementById("school-dialog-events");
        if (school.events.length) {
            eventsContainer.innerHTML = school.events.map(event => `
                <article class="school-event-item">
                    <p class="school-event-month">${event.month}</p>
                    <div><h4>${event.title}</h4><p>${event.description}</p></div>
                </article>
            `).join("");
        } else {
            eventsContainer.innerHTML = `
                <div class="school-events-pending">
                    <i class="fas fa-calendar-plus" aria-hidden="true"></i>
                    <div><h4>Approved programme schedule awaiting publication</h4><p>The school programme has been approved, but the supplied attachment contains curriculum information rather than its event schedule. The approved events will be added when the POA schedule is shared.</p></div>
                </div>
            `;
        }

        const logo = document.getElementById("school-dialog-logo");
        logo.src = school.logo;
        logo.alt = `${school.code} logo`;

        document.getElementById("school-dialog-social").href = school.social;
        schoolDialog.showModal();
    });
});

if (schoolDialog && schoolDialogClose) {
    schoolDialogClose.addEventListener("click", () => schoolDialog.close());
    schoolDialog.addEventListener("click", event => {
        const bounds = schoolDialog.getBoundingClientRect();
        const inside = event.clientX >= bounds.left && event.clientX <= bounds.right &&
            event.clientY >= bounds.top && event.clientY <= bounds.bottom;
        if (!inside) schoolDialog.close();
    });
}

// =========================================
// FEBESC GUIDED CONTACT CHATBOT
// =========================================

const councilContacts = {
    febesc: { label: "FEBESC Faculty Council", email: "febesc.secretary@students.wits.ac.za" },
    eie: { label: "Electrical & Information Engineering", email: "eiesc.secretary@students.wits.ac.za" },
    mia: { label: "Mechanical, Industrial & Aeronautical Engineering", email: "miasc.secretary@wits.ac.za" },
    mining: { label: "Mining Engineering", email: "mesc.secretary@students.wits.ac.za" },
    cem: { label: "Construction Economics & Management", email: "cemsc.studentdevelopment@students.wits.ac.za" },
    chemet: { label: "Chemical & Metallurgical Engineering", email: "chemetsc.secretary@students.wits.ac.za" },
    soap: { label: "Architecture & Planning", email: "soapsc.secretary@students.wits.ac.za" },
    civil: { label: "Civil & Environmental Engineering", email: "ceesc.secretary@students.wits.ac.za" }
};

const chatbotMarkup = `
    <button class="chatbot-launcher" type="button" aria-label="Open FEBESC contact assistant" aria-expanded="false">
        <i class="fas fa-comments" aria-hidden="true"></i>
        <span>Ask FEBESC</span>
    </button>
    <div class="chatbot-panel" role="dialog" aria-label="FEBESC contact assistant" aria-hidden="true">
        <div class="chatbot-header">
            <div class="chatbot-identity">
                <span class="chatbot-avatar"><i class="fas fa-compass" aria-hidden="true"></i></span>
                <div><strong>FEBESC Assistant</strong><small><span aria-hidden="true"></span> Ready to help</small></div>
            </div>
            <button class="chatbot-close" type="button" aria-label="Close contact assistant"><i class="fas fa-xmark" aria-hidden="true"></i></button>
        </div>
        <div class="chatbot-messages" role="log" aria-live="polite" aria-relevant="additions"></div>
        <form class="chatbot-composer">
            <label class="sr-only" for="chatbot-input">Type your reply</label>
            <textarea id="chatbot-input" rows="1" placeholder="Type your reply..." autocomplete="off"></textarea>
            <button type="submit" aria-label="Send reply"><i class="fas fa-paper-plane" aria-hidden="true"></i></button>
        </form>
        <p class="chatbot-privacy"><i class="fas fa-lock" aria-hidden="true"></i> This website does not save the chat. Sent emails may be retained by the recipient. <a class="chatbot-privacy-link" href="#">Privacy notice</a></p>
    </div>
`;

const chatbotRoot = document.createElement("div");
chatbotRoot.className = "febesc-chatbot";
chatbotRoot.innerHTML = chatbotMarkup;
document.body.appendChild(chatbotRoot);

const privacyPageHref = window.location.pathname.includes("/events/") ? "../privacy.html" : "privacy.html";
chatbotRoot.querySelector(".chatbot-privacy-link").href = privacyPageHref;

document.querySelectorAll("footer").forEach(footer => {
    if (footer.querySelector(".privacy-footer-link")) return;
    const privacyLink = document.createElement("a");
    privacyLink.className = "privacy-footer-link";
    privacyLink.href = privacyPageHref;
    privacyLink.innerHTML = `<i class="fas fa-shield-halved" aria-hidden="true"></i> Privacy Notice`;
    footer.appendChild(privacyLink);
});

const chatbotLauncher = chatbotRoot.querySelector(".chatbot-launcher");
const chatbotPanel = chatbotRoot.querySelector(".chatbot-panel");
const chatbotClose = chatbotRoot.querySelector(".chatbot-close");
const chatbotMessages = chatbotRoot.querySelector(".chatbot-messages");
const chatbotComposer = chatbotRoot.querySelector(".chatbot-composer");
const chatbotInput = chatbotRoot.querySelector("#chatbot-input");

let chatbotStarted = false;
let chatbotStep = "school";
const chatbotDetails = { school: "", affiliation: "", name: "", email: "", studentNumber: "", message: "" };

function addChatMessage(text, sender = "bot") {
    const message = document.createElement("div");
    message.className = `chatbot-message ${sender}`;
    message.textContent = text;
    chatbotMessages.appendChild(message);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    return message;
}

function addChatOptions(options) {
    const optionsGroup = document.createElement("div");
    optionsGroup.className = "chatbot-options";
    options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = option.label;
        button.addEventListener("click", () => option.action(button));
        optionsGroup.appendChild(button);
    });
    chatbotMessages.appendChild(optionsGroup);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function disableChatOptions() {
    chatbotMessages.querySelectorAll(".chatbot-options button").forEach(button => button.disabled = true);
}

function askForSchool() {
    chatbotStep = "school";
    chatbotInput.disabled = true;
    addChatMessage("Hi! Welcome to the FEBESC contact assistant. Which school or council would you like to contact?");
    addChatOptions(Object.entries(councilContacts).map(([key, council]) => ({
        label: council.label,
        action: () => {
            disableChatOptions();
            chatbotDetails.school = key;
            addChatMessage(council.label, "user");
            askForAffiliation();
        }
    })));
}

function askForAffiliation() {
    chatbotStep = "affiliation";
    chatbotInput.disabled = true;
    addChatMessage("Are you a Wits student, a Wits staff member, or a visitor?");
    addChatOptions([
        { label: "Wits student", value: "Wits student" },
        { label: "Wits staff", value: "Wits staff" },
        { label: "Visitor", value: "Visitor" }
    ].map(item => ({
        label: item.label,
        action: () => {
            disableChatOptions();
            chatbotDetails.affiliation = item.value;
            addChatMessage(item.label, "user");
            chatbotStep = "name";
            chatbotInput.disabled = false;
            chatbotInput.placeholder = "Enter your full name";
            addChatMessage("What is your full name?");
            chatbotInput.focus();
        }
    })));
}

function showChatError(text) {
    const error = addChatMessage(text);
    error.classList.add("error");
}

function prepareEmailDraft() {
    chatbotStep = "complete";
    chatbotInput.disabled = true;
    chatbotComposer.classList.add("is-complete");

    const council = councilContacts[chatbotDetails.school];
    const subject = `Website enquiry for ${council.label} from ${chatbotDetails.name}`;
    const bodyLines = [
        `Council: ${council.label}`,
        `Name: ${chatbotDetails.name}`,
        `Wits relationship: ${chatbotDetails.affiliation}`,
        `Contact email: ${chatbotDetails.email}`,
        chatbotDetails.studentNumber ? `Student number: ${chatbotDetails.studentNumber}` : "",
        "",
        "Message:",
        chatbotDetails.message
    ].filter(line => line !== "");
    const mailtoUrl = `mailto:${council.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    addChatMessage(`Thank you, ${chatbotDetails.name}. Your message is ready for ${council.label}. Review it in your email app, then press Send there. The receiving mailbox may retain sent correspondence as explained in the Privacy Notice.`);

    const actionGroup = document.createElement("div");
    actionGroup.className = "chatbot-email-actions";

    const sendLink = document.createElement("a");
    sendLink.href = mailtoUrl;
    sendLink.className = "chatbot-email-link";
    sendLink.innerHTML = `<i class="fas fa-envelope" aria-hidden="true"></i> Open email draft`;

    const restartButton = document.createElement("button");
    restartButton.type = "button";
    restartButton.className = "chatbot-restart";
    restartButton.innerHTML = `<i class="fas fa-rotate-right" aria-hidden="true"></i> Start again`;
    restartButton.addEventListener("click", resetChatbot);

    actionGroup.append(sendLink, restartButton);
    chatbotMessages.appendChild(actionGroup);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function resetChatbot() {
    chatbotMessages.innerHTML = "";
    chatbotComposer.classList.remove("is-complete");
    Object.keys(chatbotDetails).forEach(key => chatbotDetails[key] = "");
    chatbotInput.value = "";
    askForSchool();
}

function handleChatReply(value) {
    const reply = value.trim();
    if (!reply) return;

    if (chatbotStep === "name") {
        if (reply.length < 2) return showChatError("Please enter your full name.");
        chatbotDetails.name = reply;
        addChatMessage(reply, "user");

        if (chatbotDetails.affiliation === "Wits student") {
            chatbotStep = "student-number";
            chatbotInput.placeholder = "Enter your student number";
            addChatMessage("Please enter your Wits student number. I will add @students.wits.ac.za to create your student email address.");
        } else {
            chatbotStep = "email";
            chatbotInput.placeholder = chatbotDetails.affiliation === "Wits staff" ? "Enter your Wits staff email" : "Enter your email address";
            addChatMessage(chatbotDetails.affiliation === "Wits staff" ? "Please enter your full Wits staff email address." : "Please enter your email address.");
        }
        return;
    }

    if (chatbotStep === "student-number") {
        const studentNumber = reply.replace(/\s+/g, "");
        if (!/^\d{6,9}$/.test(studentNumber)) return showChatError("Please enter a valid student number using 6 to 9 digits.");
        chatbotDetails.studentNumber = studentNumber;
        chatbotDetails.email = `${studentNumber}@students.wits.ac.za`;
        addChatMessage(studentNumber, "user");
        chatbotStep = "message";
        chatbotInput.placeholder = "Type your message";
        addChatMessage(`Thanks. Your student email will be ${chatbotDetails.email}. What message would you like to send?`);
        return;
    }

    if (chatbotStep === "email") {
        const email = reply.toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showChatError("Please enter a valid email address.");
        if (chatbotDetails.affiliation === "Wits staff" && !email.endsWith("@wits.ac.za")) return showChatError("Please use your Wits staff email ending in @wits.ac.za.");
        chatbotDetails.email = email;
        addChatMessage(email, "user");
        chatbotStep = "message";
        chatbotInput.placeholder = "Type your message";
        addChatMessage("What message would you like to send?");
        return;
    }

    if (chatbotStep === "message") {
        if (reply.length < 10) return showChatError("Please provide a little more detail so the council can assist you.");
        chatbotDetails.message = reply;
        addChatMessage(reply, "user");
        prepareEmailDraft();
    }
}

function openChatbot() {
    chatbotPanel.classList.add("open");
    chatbotPanel.setAttribute("aria-hidden", "false");
    chatbotLauncher.setAttribute("aria-expanded", "true");
    if (!chatbotStarted) {
        chatbotStarted = true;
        askForSchool();
    }
}

function closeChatbot() {
    chatbotPanel.classList.remove("open");
    chatbotPanel.setAttribute("aria-hidden", "true");
    chatbotLauncher.setAttribute("aria-expanded", "false");
    chatbotLauncher.focus();
}

chatbotLauncher.addEventListener("click", () => chatbotPanel.classList.contains("open") ? closeChatbot() : openChatbot());
chatbotClose.addEventListener("click", closeChatbot);
chatbotComposer.addEventListener("submit", event => {
    event.preventDefault();
    const value = chatbotInput.value;
    chatbotInput.value = "";
    handleChatReply(value);
});
chatbotInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        chatbotComposer.requestSubmit();
    }
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && chatbotPanel.classList.contains("open")) closeChatbot();
});
