const form = document.getElementById("nameForm");
const input = document.getElementById("input");
const results = document.getElementById("resultats");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log(input.value);
    getMovieData(input.value);
})


function getMovieHTML(nom,url){
    let html = `        <a href="movie.html?nom=${nom}" class="movie-card">
          <div class="poster" style="--img:url('${url}')">
          </div>
          <h3>${nom}</h3>
        </a>`
    return html;
}



async function getMovieData(filmNom) {


    try {
        prom = await fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=974daf07&s=${filmNom}`)
        const data = await prom.json()
        if (!data) {
            console.log("No results found")
        } else {
            console.log(data.Search)
            let array = data.Search;
            results.innerHTML = ""
            for (let i = 0; i < array.length; i++) {
                let html = getMovieHTML(array[i].Title,array[i].Poster);
                results.innerHTML += html;
            }

        }
    } catch (err) {
        console.log(err)
    }
}

