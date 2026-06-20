console.log("js caricato");

const redirectBtn = document.getElementById('redirectBtn');
const statusMsg = document.getElementById('statusMsg');

redirectBtn.addEventListener('click', () => {
    statusMsg.textContent = "La pagina si ricaricherà tra 3 secondi...";

    setTimeout(() => {
        location.reload();
    }, 3000);
});