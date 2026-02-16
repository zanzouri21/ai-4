// Movie data
const movies = [
    {
        title: "Léon: The Professional",
        description: "A professional hitman reluctantly takes in a 12-year-old girl after her family is murdered, and trains her in the art of assassination.",
        image: "leon.jpg"
    },
    {
        title: "Sicario",
        description: "An FBI agent is enlisted to aid in the escalating war against drugs at the border area between the U.S. and Mexico.",
        image: "sicario.jpg"
    },
    {
        title: "Public Enemies",
        description: "The true story of notorious bank robber John Dillinger and the FBI's hunt to capture him during the 1930s.",
        image: "pubenemi.jpg"
    },
    {
        title: "Wrath of Man",
        description: "A mysterious and wild-eyed new cash truck security guard surprises his coworkers during a heist in this action thriller.",
        image: "wrath.jpg"
    },
    {
        title: "John Wick",
        description: "An ex-hitman comes out of retirement to track down the gangsters that killed his dog and took everything from him.",
        image: "john.jpg"
    }
];

// Render movies
const container = document.getElementById('movies-container');

movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';

    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}">
        <div class="movie-info">
            <h3>${movie.title}</h3>
            <p>${movie.description}</p>
        </div>
    `;
    container.appendChild(card);
});
