// ======================================
// SCRIPT.JS - PART 1
// General UI Controls
// ======================================

// Wait for page to load
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }

});

// ======================================
// MOBILE MENU
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if(menuToggle){

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("bx-x");

    });

}

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("bx-x");

    });

});

// ======================================
// DARK MODE
// ======================================

const darkBtn = document.getElementById("darkModeBtn");

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

}

if(darkBtn){

    darkBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){

            localStorage.setItem("theme","dark");

        }else{

            localStorage.setItem("theme","light");

        }

    });

}

// ======================================
// STICKY NAVBAR
// ======================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.boxShadow =
        "0 10px 25px rgba(0,0,0,.12)";

    }else{

        header.style.boxShadow = "none";

    }

});

// ======================================
// SCROLL TO TOP BUTTON
// ======================================

const scrollTopBtn =
document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        scrollTopBtn.classList.add("show");

    }else{

        scrollTopBtn.classList.remove("show");

    }

});

if(scrollTopBtn){

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}

// ======================================
// SMOOTH SCROLL FOR NAV LINKS
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ======================================
// SCRIPT.JS - PART 2
// Final UI Features
// ======================================

// ======================================
// ACTIVE NAVIGATION
// ======================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


// ======================================
// SIMPLE SCROLL ANIMATION
// ======================================

const animatedElements = document.querySelectorAll(
".food-card, .review-card, .feature-box, .special-card, .contact-wrapper"
);

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

},{
    threshold:0.15
});

animatedElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = ".6s ease";

    observer.observe(el);

});


// ======================================
// CONTACT FORM
// ======================================

// const contactForm =
// document.querySelector(".contact-form form");

// if(contactForm){

//     contactForm.addEventListener("submit", e => {

//         e.preventDefault();

//         const name =
//         contactForm.querySelector("input[type='text']").value.trim();

//         const email =
//         contactForm.querySelector("input[type='email']").value.trim();

//         const message =
//         contactForm.querySelector("textarea").value.trim();

//         if(name === "" || email === "" || message === ""){

//             alert("Please fill all fields.");

//             return;

//         }

//         alert("Thank you! We'll contact you shortly.");

//         contactForm.reset();

//     });

// }

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !message) {
            alert("Please fill all fields.");
            return;
        }

        const whatsappMessage = `🍽️ *Hey!! Looking to connect with you*

👤 Name: ${name}

📧 Email: ${email}

📱 Phone: ${phone}

💬 Message:
${message}`;

        // Replace with your WhatsApp number
        const businessNumber = "919901978471";

        const whatsappURL = `https://wa.me/${businessNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");

        contactForm.reset();

    });

}


// ======================================
// RIPPLE EFFECT ON BUTTONS
// ======================================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function(e){

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = ripple.style.height = size + "px";

        ripple.style.left =
        e.clientX - rect.left - size/2 + "px";

        ripple.style.top =
        e.clientY - rect.top - size/2 + "px";

        ripple.className = "ripple";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        },600);

    });

});


// ======================================
// WELCOME MESSAGE
// ======================================

window.setTimeout(() => {

    console.log("🍔 Welcome to Cloud Kitchen!");

},1000);




//Whatsapp form submission


// const form = document.getElementById("contactForm");

// form.addEventListener("submit", function (e) {

//     e.preventDefault();

//     const name = document.getElementById("name").value;
//     const email = document.getElementById("email").value;
//     const phone = document.getElementById("phone").value;
//     const message = document.getElementById("message").value;

//     const whatsappMessage =
// `🍽️ *New Contact Form Submission*

// 👤 Name: ${name}

// 📧 Email: ${email}

// 📱 Phone: ${phone}

// 💬 Message:
// ${message}`;

//     const whatsappURL =
// `https://wa.me/919901978471?text=${encodeURIComponent(whatsappMessage)}`;

//     window.open(whatsappURL, "_blank");

//     form.reset();

// });
// ======================================
// END OF SCRIPT.JS
// ======================================