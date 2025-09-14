const items = document.querySelectorAll('.item');

items.forEach (item => {
    item.addEventListener('mouseover', () => {
        removeFocus ();
        item.classList.add ('selected');
    })
})
removeFocus = () => {
    items.forEach (item => {
        item.classList.remove ('selected');
    })
}
gsap.from(".main", {opacity:0, duration: 4, rotation: 180, repeat: -2})