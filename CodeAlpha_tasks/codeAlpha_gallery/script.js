const galleryData = [
    { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80", category: "nature" },
    { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80", category: "nature" },
    { src: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80", category: "nature" },
    { src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=80", category: "nature" },
    { src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80", category: "nature" },
    { src: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=800&q=80", category: "nature" },

    { src: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=800&q=80", category: "animals" },
    { src: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=800&q=80", category: "animals" },
    { src: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=800&q=80", category: "animals" },

    { src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80", category: "city" },
    { src: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80", category: "city" },
    { src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80", category: "city" },
    { src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80", category: "city" },
    { src: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=800&q=80", category: "city" }
];

const gallery = document.querySelector(".gallery");

function loadImages(filter) {
    gallery.innerHTML = "";

    galleryData.forEach(img => {
        if (filter === "all" || img.category === filter) {
            const image = document.createElement("img");
            image.src = img.src;
            image.dataset.category = img.category;
            image.onclick = () => openLightbox(img.src);
            gallery.appendChild(image);
        }
    });
}

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(src) {
    lightbox.style.display = "block";
    lightboxImg.src = src;
}

document.querySelector(".close").onclick = () => {
    lightbox.style.display = "none";
};

let currentIndex = 0;

document.querySelector(".prev").onclick = () => {
    currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    lightboxImg.src = galleryData[currentIndex].src;
};

document.querySelector(".next").onclick = () => {
    currentIndex = (currentIndex + 1) % galleryData.length;
    lightboxImg.src = galleryData[currentIndex].src;
};

// Buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".active").classList.remove("active");
        btn.classList.add("active");
        loadImages(btn.dataset.filter);
    });
});

// DEFAULT → Show ALL photos
loadImages("all");
