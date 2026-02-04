function selectRarity(selected) {
    // Hide previous celebration
    document.getElementById('celebration').style.display = 'none';
    
    if (selected === 'mystery') {
        // Fade all other rarities
        const rarities = document.querySelectorAll('.rarity');
        rarities.forEach(rarity => {
            if (!rarity.classList.contains('mystery')) {
                rarity.classList.add('faded');
            }
        });
        
        // Show celebration
        document.getElementById('celebration').style.display = 'block';
        
        // After a short delay, transform the mystery button smoothly
        setTimeout(() => {
            const mystery = document.querySelector('.mystery');
            mystery.classList.add('centered');
            const circle = mystery.querySelector('.circle');
            circle.innerHTML = '🎂';
            circle.style.fontSize = '150px';
            const label = mystery.querySelector('.label');
            label.innerHTML = 'Gratulerer!!!';
        }, 1000); // 1 second delay
    } else {
        // Fade the selected button
        document.querySelector('.' + selected).classList.add('faded');
        
        // Show celebration
        document.getElementById('celebration').style.display = 'block';
    }
}

// Set QR code to current URL
document.addEventListener('DOMContentLoaded', () => {
    const qrCode = document.getElementById('qrCode');
    qrCode.src = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(window.location.href)}`;
});