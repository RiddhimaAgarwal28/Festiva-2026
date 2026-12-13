// MOBILE NAVIGATION
function toggleMenu() {
    let menu = document.getElementById("navLinks");
    if (menu) {
        menu.classList.toggle("show");
    }
}

// FESTIVAL COUNTDOWN

let festivalDate = new Date("January 25, 2027 00:00:00").getTime();

function updateCountdown() {
    let now = new Date().getTime();
    let distance = festivalDate - now;

    if (distance <= 0) {
        document.querySelector(".countdown-section").innerHTML =
            "<h3>FESTIVA 2026 HAS BEGUN!</h3>";
        clearInterval(countdownInterval);
        return;
    }

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((distance / (1000 * 60)) % 60);
    let seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}

if (document.querySelector(".countdown-section")) {
    updateCountdown();
    let countdownInterval = setInterval(updateCountdown, 1000);
}

// HOMEPAGE ANNOUNCEMENTS
let announcements = [
    {
        title: "Registrations Opening Soon",
        description: "Get ready to register for your favourite events.",
        date: "COMING SOON"
    },
    {
        title: "Event Schedule Announcement",
        description: "The complete festival schedule will be released soon.",
        date: "UPCOMING"
    },
    {
        title: "Stay Connected",
        description: "Follow festival updates and important notices here.",
        date: "IMPORTANT"
    }
];
let announcementList = document.getElementById("announcementList");
if (announcementList) {
    for (let i = 0; i < announcements.length; i++) {
        let item = document.createElement("div");
        item.className = "announcement-item";
        item.innerHTML = `
            <div class="announcement-info">
                <span class="announcement-number">0${i + 1}</span>
                <div>
                    <h3>${announcements[i].title}</h3>
                    <p>${announcements[i].description}</p>
                </div>
            </div>
            <span class="announcement-date">
                ${announcements[i].date}
            </span>
        `;
        announcementList.appendChild(item);
    }
}

// EVENTS DATA
let events = [
    {
        name: "CodeForge",
        category: "Technical",
        description: "Test your programming skills and solve exciting coding challenges.",
        symbol: "</>",
        style: "list-tech"
    },
    {
        name: "StageVerse",
        category: "Cultural",
        description: "Showcase your talent through music, dance and performances.",
        symbol: "✳",
        style: "list-cultural"
    },
    {
        name: "GameGrid",
        category: "E-Gaming",
        description: "Compete with other players and test your gaming strategies.",
        symbol: "⌁",
        style: "list-gaming"
    },
    {
        name: "WordWars",
        category: "Literary",
        description: "Express your ideas through words, writing and speaking.",
        symbol: "Aa",
        style: "list-literary"
    },
    {
        name: "FrameRush",
        category: "Photography",
        description: "Capture creative moments and showcase your photography skills.",
        symbol: "◉",
        style: "list-photo"
    },
    {
    name: "Pitch Point",
    category: "Business",
    description: "Present your business ideas, showcase innovation and pitch your startup concepts.",
    symbol: "↗",
    style: "list-business"
    }
];

// DISPLAY AND SEARCH EVENTS
let searchInput = document.getElementById("searchInput");
let categoryFilter = document.getElementById("categoryFilter");
let eventsContainer = document.getElementById("eventsContainer");
let eventCount = document.getElementById("eventCount");
let noEvents = document.getElementById("noEvents");
function displayEvents() {
    if (!eventsContainer) {
        return;
    }
    let searchValue = searchInput.value.toLowerCase();
    let selectedCategory = categoryFilter.value;
    eventsContainer.innerHTML = "";
    let count = 0;
    for (let i = 0; i < events.length; i++) {
        let event = events[i];
        // SEARCH CONDITION
        let matchesSearch = event.name.toLowerCase().includes(searchValue);
        // CATEGORY CONDITION
        let matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;
        if (matchesSearch && matchesCategory) {
            count++;
            let card = document.createElement("div");
            card.className = "list-event-card";
            card.innerHTML = `
            <div class="list-event-top ${event.style}">
            <span>${event.category.toUpperCase()}</span>
            <strong>${event.symbol}</strong>
            </div>
            <div class="list-event-content">
            <h3>${event.name}</h3>
            <p>${event.description}</p>
            <a href="register.html">
            REGISTER NOW ↗
            </a>
            </div>
            `;
            eventsContainer.appendChild(card);
        }
    }

    // UPDATE RESULT COUNT
    eventCount.innerHTML = count + " EVENTS FOUND";
    // SHOW MESSAGE IF NO EVENTS MATCH
    if (count === 0) {
        noEvents.style.display = "block";
    }
    else {
        noEvents.style.display = "none";
    }
}

// SEARCH EVENT WHEN USER TYPES
if (searchInput && categoryFilter) {
    searchInput.addEventListener("input", displayEvents);
    categoryFilter.addEventListener("change", displayEvents);
    displayEvents();
}

// REGISTRATION FORM VALIDATION
let registrationForm = document.getElementById("registrationForm");
if (registrationForm) {
    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();
        // GET VALUES
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let selectedEvent = document.getElementById("event").value;

        // ERROR ELEMENTS
        let nameError = document.getElementById("nameError");
        let emailError = document.getElementById("emailError");
        let phoneError = document.getElementById("phoneError");
        let eventError = document.getElementById("eventError");
        let successMessage = document.getElementById("successMessage");

        // CLEAR OLD ERRORS
        nameError.innerHTML = "";
        emailError.innerHTML = "";
        phoneError.innerHTML = "";
        eventError.innerHTML = "";
        successMessage.innerHTML = "";
        let valid = true;
        // NAME VALIDATION
        if (name === "" || !/^[A-Za-z ]+$/.test(name)) {
            nameError.innerHTML = "Please enter a valid name.";
            valid = false;
        }
        // EMAIL VALIDATION
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            emailError.innerHTML = "Please enter a valid email.";
            valid = false;
        }
        // PHONE VALIDATION
        if (!/^[0-9]{10}$/.test(phone)) {
            phoneError.innerHTML = "Enter a valid 10-digit phone number.";
            valid = false;
        }
        // EVENT VALIDATION
        if (selectedEvent === "") {
            eventError.innerHTML = "Please select an event.";
            valid = false;
        }
        // SUCCESS MESSAGE
        if (valid) {
            successMessage.innerHTML =
                "Registration successful! Thank you for participating in Festiva 2026.";
            registrationForm.reset();
        }
    });
}

// FESTIVAL SCHEDULE
let schedule = [
    {
        day: 1,
        time: "09:00 AM",
        name: "Opening Ceremony",
        venue: "Main Auditorium",
        category: "CULTURAL"
    },
    {
        day: 1,
        time: "11:00 AM",
        name: "CodeForge",
        venue: "Computer Lab",
        category: "TECHNICAL"
    },
    {
        day: 1,
        time: "02:00 PM",
        name: "StageVerse",
        venue: "Main Stage",
        category: "CULTURAL"
    },
    {
        day: 2,
        time: "10:00 AM",
        name: "GameGrid",
        venue: "Seminar Hall",
        category: "E-GAMING"
    },
    {
        day: 2,
        time: "12:00 PM",
        name: "WordWars",
        venue: "Room 204",
        category: "LITERARY"
    },
    {
        day: 2,
        time: "03:00 PM",
        name: "FrameRush",
        venue: "Exhibition Area",
        category: "PHOTOGRAPHY"
    }
];

let scheduleContainer = document.getElementById("scheduleContainer");
let dayButtons = document.querySelectorAll(".day-btn");
let scheduleMessage = document.getElementById("scheduleMessage");
function displaySchedule(day) {
    if (!scheduleContainer) {
        return;
    }
    scheduleContainer.innerHTML = "";
    let list = document.createElement("div");
    list.className = "schedule-list";
    let count = 0;
    for (let i = 0; i < schedule.length; i++) {
        if (schedule[i].day === day) {
            count++;
            let item = document.createElement("div");
            item.className = "schedule-item";
            item.innerHTML = `
                <div class="schedule-time">
                    ${schedule[i].time}
                </div>
                <div class="schedule-details">
                    <h3>${schedule[i].name}</h3>
                    <p>Venue: ${schedule[i].venue}</p>
                </div>
                <div class="schedule-category">
                    ${schedule[i].category}
                </div>
            `;
            list.appendChild(item);
        }
    }
    if (count > 0) {
        scheduleContainer.appendChild(list);
        scheduleMessage.innerHTML = count + " EVENTS SCHEDULED";
    }
    else {
        scheduleMessage.innerHTML = "No events scheduled for this day.";
    }
}

// DAY BUTTON FUNCTIONALITY
if (dayButtons.length > 0) {
    dayButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            let selectedDay = Number(this.dataset.day);
            dayButtons.forEach(function(btn) {
                btn.classList.remove("active");
            });
            this.classList.add("active");
            displaySchedule(selectedDay);
        });
    });
    displaySchedule(1);
}
let galleryImages = document.querySelectorAll(".gallery-card img");
let imageModal = document.getElementById("imageModal");
let modalImage = document.getElementById("modalImage");
let closeModal = document.getElementById("closeModal");

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        modalImage.src = this.src;
        imageModal.style.display = "flex";
    });
});
if (closeModal) {
    closeModal.addEventListener("click", function() {
        imageModal.style.display = "none";
    });
}
if (imageModal) {
    imageModal.addEventListener("click", function(event) {
        if (event.target === imageModal) {
            imageModal.style.display = "none";
        }
    });
}
let contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        let name = document.getElementById("contactName").value.trim();
        let email = document.getElementById("contactEmail").value.trim();
        let subject = document.getElementById("contactSubject").value.trim();
        let message = document.getElementById("contactMessage").value.trim();
        let valid = true;
        document.getElementById("contactNameError").innerHTML = "";
        document.getElementById("contactEmailError").innerHTML = "";
        document.getElementById("contactSubjectError").innerHTML = "";
        document.getElementById("contactMessageError").innerHTML = "";
        document.getElementById("contactSuccess").innerHTML = "";
        if (!/^[A-Za-z ]+$/.test(name)) {
            document.getElementById("contactNameError").innerHTML = "Enter a valid name.";
            valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("contactEmailError").innerHTML = "Enter a valid email.";
            valid = false;
        }
        if (subject === "") {
            document.getElementById("contactSubjectError").innerHTML = "Subject is required.";
            valid = false;
        }
        if (message.length < 10) {
            document.getElementById("contactMessageError").innerHTML = "Message must contain at least 10 characters.";
            valid = false;
        }
        if (valid) {
            document.getElementById("contactSuccess").innerHTML =
                "Your message has been submitted successfully!";
            contactForm.reset();
        }
    });
}

// Back to Top Button
const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.id = "backToTop";
backToTop.title = "Back to Top";

document.body.appendChild(backToTop);

// Show button when scrolling
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

// Scroll smoothly to top
backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".featured-card, .list-event-card"
);

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// FAQ Accordion
let faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function(question) {
    question.addEventListener("click", function() {
        let currentItem = this.parentElement;

        currentItem.classList.toggle("active");
    });
});