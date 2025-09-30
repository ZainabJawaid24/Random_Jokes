const jokeEl = document.getElementById("joke");
const btn = document.getElementById("btn");

function getJoke(){
    fetch("https://api.chucknorris.io/jokes/random")
    .then(res => res.json())
    .then(data => {
        jokeEl.textContent = data.value;
    })
    .catch(() => {
        jokeEl.textContent = "Oops! Joke not found.";
    });
}

btn.addEventListener("click", getJoke);