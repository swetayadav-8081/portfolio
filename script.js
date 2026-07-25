const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = new FormData(form);

    status.style.color = "#00e5ff";
    status.innerHTML = "⏳ Sending message...";

    try {

        const response = await fetch(form.action, {

            method: "POST",
            body: data,
            headers: {
                "Accept": "application/json"
            }

        });

        if (response.ok) {

            status.style.color = "#00ff88";
            status.innerHTML = "✅ Message sent successfully! I'll get back to you soon.";

            form.reset();

        } else {

            status.style.color = "#ff4d4d";
            status.innerHTML = "❌ Oops! Something went wrong. Please try again.";

        }

    } catch (error) {

        status.style.color = "#ff4d4d";
        status.innerHTML = "❌ Network error. Please check your internet connection.";

    }

});

// ================= ACTIVE NAVBAR =================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ================= BACK TO TOP =================

const scrollBtn=document.getElementById("scrollTopBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        scrollBtn.style.display = "flex";

    }

    else{

        scrollBtn.style.display="none";

    }

});

scrollBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ================= AOS =================

AOS.init({

    duration: 900,

    once: true,

    easing: "ease-in-out"

});