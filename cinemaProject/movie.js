const params = new URLSearchParams(window.location.search);

const title = document.getElementById("titre");
const container = document.getElementById("containerid");


const nom = params.get("nom");
console.log("start");
console.log(nom);

async function getCurrentMovieData(nom){
    try {
        prom = await fetch(`http://www.omdbapi.com/?apikey=974daf07&t=${nom}`)
        const data = await prom.json()

        if (!data) {
            console.log("No results found")
        } else {
            console.log(data)

            return data;

        }
    } catch (err) {
        console.log(err)
    }
}

async function initMoviePage(){
    let filmData = await getCurrentMovieData(nom);
    console.log(filmData);
    changeHTML(filmData)
}

function getContainerHTML(Data) {
    let HTML = `        <div id="innerPoster" class="poster" data-title="${Data.Title}" style="--img:url('${Data.Poster}')">

        </div>

        <div class="film-info">
          <p class="fil-ariane"><a href="index.html">Accueil</a> / <a href="search.html">Recherche</a> / Film</p>
          <h1>${Data.Title}</h1>
          

          <div class="film-meta">
            <span>${Data.Year}</span>
            <span>${Data.Genre}</span>
            <span>${Data.Rated}</span>
          </div>

          <div class="score">
            <div class="cercle">${Data.Metascore/10}</div>
            <small><br>Metascore</small>
          </div>

          <h2>Synopsis</h2>
          <p class="synopsis" id="resume">
            ${Data.Plot}
          </p>

          <div class="equipe">
            <div><strong>Actors :</strong><span>${Data.Actors}</span>
          </div>

          <div class="film-actions">
            <a href="search.html" class="btn btn-ghost">← Retour à la recherche</a>
          </div>
        </div>`
    return HTML
}

function changeHTML(data) {
    console.log("changing html")
    console.log(data)
    title.textContent = data.Title;
    container.innerHTML = getContainerHTML(data);
}

initMoviePage()