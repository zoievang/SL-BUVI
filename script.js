const movies = [
    {
        title: "Avengers: Infinity War",
        img: "movie1.jpg",
        trailer: "6ZfuNTqbHE8"
    },
    {
        title: "Batman",
        img: "movie2.jpg",
        trailer: "3JZ_D3ELwOQ"
    },
    {
        title: "Spider Man",
        img: "movie3.jpg",
        trailer: "JfVOs4VSpmA"
    },
    {
        title: "John Wick",
        img: "movie4.jpg",
        trailer: "Q9YxXK6t6sA"
    }
];

/* ================= LOAD MOVIES ================= */
function loadMovies(list = movies){
    const container = document.getElementById("movieContainer");
    container.innerHTML = "";

    list.forEach(m=>{
        container.innerHTML += `
        <div class="movie" onclick="openTrailer('${m.trailer}')">
            <img src="${m.img}">
            <div class="hoverText">▶ Watch Trailer</div>
            <p>${m.title}</p>
        </div>`;
    });
}

/* ================= TRAILER PLAYER ================= */
function openTrailer(id){
    const box = document.getElementById("playerBox");
    const player = document.getElementById("player");

    box.style.display = "block";

    player.src = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1`;
}

/* ================= SEARCH SYSTEM ================= */
document.getElementById("searchBox").addEventListener("input", function(){
    let value = this.value.toLowerCase();

    let filtered = movies.filter(m =>
        m.title.toLowerCase().includes(value)
    );

    loadMovies(filtered);
});

/* ================= INIT ================= */
loadMovies();