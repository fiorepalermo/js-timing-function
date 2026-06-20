console.log("js caricato");

const colorBtn = document.querySelector('#colorBtn');

colorBtn.addEventListener('click', () => {
    setTimeout(() => {
        document.querySelector('body').style.backgroundColor = "lightblue";
    }, 2000);
});