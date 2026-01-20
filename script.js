// --- Data Generation ---
const artists = ["Elara Vance", "Julian Thorne", "Kaelo X", "Mira Sova", "Davide Ricci", "Sarah Jenkins", "Unknown Entity", "Bot-74", "Elena Fisher"];
const styles = ["Cyberpunk", "Neo-Impressionism", "Abstract", "Surrealism", "Digital Glitch", "Minimalist", "Baroque Revival"];
const mediums = ["Digital Render", "Oil on Canvas", "Acrylic", "Mixed Media", "3D Scan", "Charcoal"];

const descriptions = [
    "This piece explores the duality of man and machine in the modern era. The sharp contrasts represent the conflict between nature and technology.",
    "A serene depiction of a dreamscape, utilizing soft gradients to evoke a sense of nostalgia and lost memories.",
    "Chaos manifest. The artist used algorithmic generation to create patterns that are mathematically perfect yet visually disturbing.",
    "An intimate study of light and shadow. The subject is obscured, inviting the viewer to project their own emotions onto the canvas.",
    "A bold statement on consumerism. The vibrant colors hide a darker, more cynical message about the state of society.",
    "Inspired by the silence of deep space. The vast emptiness is captured through minimalist strokes and deep voids."
];

let imageIdCounter = 100; // Starting ID for picsum

// --- State ---
let isLoading = false;

// --- DOM Elements ---
const galleryGrid = document.getElementById('gallery-grid');
const loader = document.getElementById('loader');
const detailView = document.getElementById('detail-view');
const backBtn = document.getElementById('back-btn');

// --- Event Listeners ---
backBtn.addEventListener('click', closeDetailView);

window.addEventListener('scroll', () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    // If we are near the bottom of the page (within 100px)
    if (scrollTop + clientHeight >= scrollHeight - 100) {
        loadMoreArt();
    }
});

// --- Functions ---

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateArtData(count) {
    const newArt = [];
    for (let i = 0; i < count; i++) {
        imageIdCounter++;
        newArt.push({
            id: imageIdCounter,
            title: `Composition #${Math.floor(Math.random() * 9000) + 1000}`,
            artist: getRandomItem(artists),
            style: getRandomItem(styles),
            medium: getRandomItem(mediums),
            year: Math.floor(Math.random() * (2024 - 1990) + 1990),
            desc: getRandomItem(descriptions) + " " + getRandomItem(descriptions),
            dimensions: `${Math.floor(Math.random() * 200 + 50)} x ${Math.floor(Math.random() * 200 + 50)} cm`,
            imageUrl: `https://picsum.photos/id/${imageIdCounter}/600/800`
        });
    }
    return newArt;
}

function createArtCard(art) {
    const card = document.createElement('div');
    card.className = 'art-card';
    card.onclick = () => openDetailView(art);

    card.innerHTML = `
        <div class="art-image-container">
            <img src="${art.imageUrl}" alt="${art.title}" class="art-image" loading="lazy">
        </div>
        <div class="art-info">
            <div class="art-title">${art.title}</div>
            <div class="art-artist">${art.artist}</div>
        </div>
    `;
    return card;
}

function loadMoreArt() {
    if (isLoading) return;
    isLoading = true;
    
    // Simulate network delay
    setTimeout(() => {
        const newArtworks = generateArtData(8);
        newArtworks.forEach(art => {
            galleryGrid.appendChild(createArtCard(art));
        });
        isLoading = false;
    }, 500);
}

// --- Detail View Logic ---

function openDetailView(art) {
    // Populate Data
    document.getElementById('dt-img').src = art.imageUrl;
    document.getElementById('dt-title').innerText = art.title;
    document.getElementById('dt-artist').innerText = art.artist;
    document.getElementById('dt-desc').innerText = art.desc;
    document.getElementById('dt-year').innerText = art.year;
    document.getElementById('dt-medium').innerText = art.medium;
    document.getElementById('dt-dim').innerText = art.dimensions;
    document.getElementById('dt-style').innerText = art.style;

    // Animation Transition
    detailView.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Stop background scrolling
    
    // Simple fade in using setTimeout to allow display:block to render first
    setTimeout(() => {
        detailView.style.opacity = '1';
    }, 10);
}

function closeDetailView() {
    detailView.style.opacity = '0';
    setTimeout(() => {
        detailView.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
    }, 300);
}

// --- Initialization ---
loadMoreArt(); // Load initial batch