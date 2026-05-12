// ==================== LANDING PAGE FUNCTIONS ====================

function filterLandingProducts(type, button) {
    document.querySelectorAll('.landing-tab').forEach(tab => tab.classList.remove('active'));
    button.classList.add('active');

    const cards = document.querySelectorAll('#landing-cards .landing-card');
    cards.forEach(card => {
        const cardType = card.dataset.type;
        const visible = type === 'all' || cardType === type || cardType === 'both';
        card.style.display = visible ? 'block' : 'none';
    });
}
