const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');


searchInput.addEventListener('focus', () => {
    searchBox.classList.add('active');
});

document.addEventListener('click', (e) => {
    if (!searchBox.contains(e.target)) {
        searchBox.classList.remove('active');
    }
});