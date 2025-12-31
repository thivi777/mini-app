const bulbs = document.querySelectorAll('.bulb'); 
const onBtn = document.getElementById('on');
const offBtn = document.getElementById('off');

onBtn.addEventListener('click', () => {
    bulbs.forEach(bulb => bulb.style.backgroundColor = 'yellow');
});

offBtn.addEventListener('click', () => {
    bulbs.forEach(bulb => bulb.style.backgroundColor = 'gray');
});