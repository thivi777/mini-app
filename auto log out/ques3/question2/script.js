const images = ["img/download.jpeg", "download (1).jpeg", "", "img/pic2.jpeg"

];

let index = 0;

setInterval(() => {
    document.getElementById("slider").src = images[index];
    index++;
    if (index === images.length) index = 0;
}, 2000);
