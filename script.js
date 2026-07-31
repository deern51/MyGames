const searchbar = document.querySelector('#search input');
const srchbutton = document.querySelector('#search button');
const games = document.querySelectorAll('.game');


srchbutton.onclick = (event) => {
    event.preventDefault();
    for (const game of games) {
        let gameName = game.id;
        let gamestyle = document.getElementById(gameName);
        if (gameName.includes(searchbar.value)) {
            gamestyle.style.display = "";
        } else {
            gamestyle.style.display = "none";
        }
    }
};
