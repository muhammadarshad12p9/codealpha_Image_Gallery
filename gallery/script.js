const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCategory = document.getElementById("lightbox-category");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

function getVisibleItems() {
    return Array.from(galleryItems).filter(item => {
        return !item.classList.contains("hide");
    });
}


function openLightbox(index) {

    const visibleItems = getVisibleItems();

    if (visibleItems.length === 0) {
        return;
    }

    currentIndex = index;

    const item = visibleItems[currentIndex];

    const image = item.querySelector("img");
    const title = item.querySelector("h3");
    const category = item.querySelector("p");

    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;

    lightboxTitle.textContent = title.textContent;
    lightboxCategory.textContent = category.textContent;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}



function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";
}



function nextImage() {

    const visibleItems = getVisibleItems();

    currentIndex++;

    if (currentIndex >= visibleItems.length) {
        currentIndex = 0;
    }

    openLightbox(currentIndex);
}

function previousImage() {

    const visibleItems = getVisibleItems();

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleItems.length - 1;
    }

    openLightbox(currentIndex);
}



galleryItems.forEach((item) => {

    item.addEventListener("click", function () {

        const visibleItems = getVisibleItems();

        const index = visibleItems.indexOf(item);

        openLightbox(index);

    });

});

nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);


closeBtn.addEventListener("click", closeLightbox);


lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});



document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

});


filterButtons.forEach((button) => {

    button.addEventListener("click", function() {

        
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

    
        button.classList.add("active");

    
        const filter = button.dataset.filter;

    
        galleryItems.forEach(item => {

            const category = item.dataset.category;

            if (filter === "all" || category === filter) {

                item.classList.remove("hide");

            } else {

                item.classList.add("hide");

            }

        });

    });

});