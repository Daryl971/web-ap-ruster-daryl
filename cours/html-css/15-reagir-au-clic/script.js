const boutonSilentVipers = document.querySelector('#bouton-details');
const details = document.querySelector('#details-equipe');

boutonSilentVipers.addEventListener('click', function () {
    details.classList.toggle('cachee');
});
