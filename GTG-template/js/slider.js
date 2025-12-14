let index = 0;
const images = [
    "./assets/image/perfume_1.png",
    "./assets/image/perfume_2.png",
    "./assets/image/perfume_3.png",
    "./assets/image/perfume_4.png",
    "./assets/image/perfume_5.png",
    "./assets/image/perfume_6.png",
    "./assets/image/perfume_7.png",
    "./assets/image/perfume_8.png"
];

window.addEventListener("DOMContentLoaded", () => {
    const mainImg = document.getElementById("mainImage");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");
    const thumbnailRow = document.getElementById("thumbnailRow");
    const dotContainer = document.querySelector(".dots");

    let thumbnails = [];
    let dots = [];
    let index = 0;

    // Create thumbnails
    images.forEach((img, i) => {
        const thumb = document.createElement("img");
        thumb.src = img;
        thumb.className = "thumb";
        thumb.dataset.index = i;
        thumb.setAttribute("loading", "lazy");

        thumb.addEventListener("click", () => updateSlide(i));
        thumbnailRow.appendChild(thumb);
    });

    thumbnails = document.querySelectorAll(".thumb");

    // Create dots
    images.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.className = "dot";
        dot.dataset.index = i;

        dot.addEventListener("click", () => updateSlide(i));
        dotContainer.appendChild(dot);
    });

    dots = document.querySelectorAll(".dot");

    function updateSlide(i) {
        index = i;
        mainImg.src = images[index];

        // thumbnails active class
        thumbnails.forEach(t => t.classList.remove("active"));
        thumbnails[index].classList.add("active");

        // dots active class
        dots.forEach(d => d.classList.remove("active"));
        dots[index].classList.add("active");
    }

    // Navigation buttons
    nextBtn.addEventListener("click", () => {
        index = (index + 1) % images.length;
        updateSlide(index);
    });

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + images.length) % images.length;
        updateSlide(index);
    });

    updateSlide(0);
});


// add cart section function 

const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
    header.addEventListener("click", () => {
        const target = document.getElementById(header.dataset.target);

        // close all
        document.querySelectorAll(".accordion-body").forEach(b => b.classList.remove("open"));
        document.querySelectorAll(".accordion-header").forEach(h => h.classList.remove("active"));

        // open clicked one
        header.classList.add("active");
        target.classList.add("open");

        // update radio button
        header.querySelector("input").checked = true;
    });
});



// collection function 
document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".accordion-item-coll");
    items.forEach(item => {
        const header = item.querySelector(".accordion-header-coll");
        const content = item.querySelector(".accordion-content");
        const icon = item.querySelector(".acc-icon");

        header.addEventListener("click", () => {

            // Already open → close it
            if (item.classList.contains("active")) {
                item.classList.remove("active");
                content.style.maxHeight = null;
                icon.textContent = "+";
                return;
            } else {
                item.classList.add("active");
                content.style.maxHeight = 1000 + "px";
                icon.textContent = "-";

            }

            // Close all other accordion items
            items.forEach(other => {
                if (other !== item) {
                    other.classList.remove("active");
                    other.querySelector(".accordion-content").style.maxHeight = null;
                    other.querySelector(".acc-icon").textContent = "+";
                }
            });

            // Open clicked item
            item.classList.add("active");
            content.style.maxHeight = content.scrollHeight + "px";
            icon.textContent = "−";
        });
    });
});




