// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

// Start coding here...
const recommend = ({ rating }, minRating = 8) => rating >= minRating;

const topRated = movies.filter(movie => recommend(movie));

const formattedTitles = topRated.map(({ title, genre, rating }) => 
  `${title} (${genre}) - ${rating}`
);

const movieList = document.getElementById("top_movies");
formattedTitles.forEach(text => {
  const li = document.createElement("li");
  li.textContent = text;
  movieList.appendChild(li);
});
