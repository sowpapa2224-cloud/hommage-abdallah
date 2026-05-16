const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.getElementById('lightbox-close');
const galleryItems = document.querySelectorAll('.gallery-item img');

galleryItems.forEach(img => {
    img.onclick = () => {
        lightbox.classList.add('active');
        lightboxImg.src = img.src;
        document.body.style.overflow = 'hidden'; // Bloque le scroll
    };
});

closeBtn.onclick = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Réactive le scroll
};

// Fermer la lightbox en cliquant à l'extérieur de l'image
lightbox.onclick = (e) => {
    if (e.target !== lightboxImg) {
        closeBtn.onclick();
    }
};

function showDonationInfo(plateforme, numero) {
    const message = `Sadaqa Jariya pour Abdallah Cissé & Amadou Soumaré.\n\n` +
                    `L'intégralité des dons servira à l'organisation des prières le 2ème jour de la Tabaski.\n\n` +
                    `Plateforme : ${plateforme}\n` +
                    `Numéro à utiliser : ${numero}\n\n` +
                    `Qu'Allah les accueille dans son Paradis.`;
    alert(message);
}

function redirectToWave() {
    const numero = "78 898 84 76";
    const confirmation = confirm("Vous allez être redirigé vers Wave pour une Sadaqa Jariya au nom d'Abdallah et Amadou.\n\nContinuer ?");
    
    if (confirmation) {
        // Cela ouvre l'application Wave directement sur mobile
        window.location.href = "https://pay.wave.com/pay/788988476";
    }
}



function openQR() {
    document.getElementById('qr-modal').style.display = "block";
}

function closeQR() {
    document.getElementById('qr-modal').style.display = "none";
}

// Fermer si on clique en dehors de la fenêtre
window.onclick = function(event) {
    let modal = document.getElementById('qr-modal');
    if (event.target == modal) {
        closeQR();
    }
}
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x'); // Change les 3 traits en 'X'
    navbar.classList.toggle('active'); // Ouvre/ferme la navbar
};