const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palette-container');


generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function (event) {

    // Click on copy button
    if (event.target.classList.contains('copy-btn')) {
        const box = event.target.closest('.color-box');
        const hexValue = box.querySelector('.hex-value').textContent;

        navigator.clipboard
            .writeText(hexValue)
            .then(() => showCopySuccess(event.target))
            .catch(err => console.log(err));
    } // Click on color block 
     else if (event.target.classList.contains('color')) {
        const box = event.target.closest('.color-box');
        const hexValue = box.querySelector('.hex-value').textContent;

        navigator.clipboard
            .writeText(hexValue)
            /*.then(() => showCopySuccess(box.querySelector('.copy-btn')))*/
            .then(() => showCopySuccess(event.target.nextElementSibling.querySelector('.copy-btn')))
            .catch(err => console.log(err));
    }
});

function showCopySuccess(element) {
    element.classList.remove("far", "fa-copy");
    element.classList.add("fas", "fa-check");
    element.style.color = "#48bb78"; // green color
    setTimeout(() => {
        element.classList.remove("fas", "fa-check");
        element.classList.add("far", "fa-copy");
        element.style.color = ""; // reset to black
    }, 1500);
}

function generatePalette() {
    const colors = [];
    for (let i = 0; i < 5; i++) {
        colors.push(generateRandomColor());
    }
    updatePaletteDisplay(colors);
}

function generateRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll('.color-box');
    colorBoxes.forEach((box, index) => {
       const color = colors[index];
       const colorDiv = box.querySelector('.color');
       const hexValue = box.querySelector('.hex-value');

         colorDiv.style.backgroundColor = color;
            hexValue.textContent = color;
    });
}
// generatePalette();