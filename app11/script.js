const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumbs img');

thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {

        // Update main image
        mainImage.src = thumb.src;

        // Remove previous active highlights
        thumbnails.forEach(t => t.classList.remove('active'));

        // Add highlight to clicked thumbnail
        thumb.classList.add('active');

        // Smooth fade effect
        mainImage.style.opacity = "0";
        setTimeout(() => {
            mainImage.style.opacity = "1";
        }, 200);
    });
});
// Initial highlight on the first thumbnail
if (thumbnails.length > 0) {
    thumbnails[0].classList.add('active');
}