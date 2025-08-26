
// const API_KEY = 'f6e9905e'; 
// const BASE_URL = 'http://www.omdbapi.com/';

// // 🎬 Step 1: Add trailer links for each movie
// const TRAILER_LINKS = {
//   "Inception": "https://www.youtube.com/watch?v=YoHD9XEInc0",
//   "The Dark Knight": "https://www.youtube.com/watch?v=EXeTwQWrcwY",
//   "Interstellar": "https://www.youtube.com/watch?v=zSWdZVtXT7E",
//   "The Matrix": "https://www.youtube.com/watch?v=vKQi3bBA1y8",
//   "Panchayat": "https://www.youtube.com/watch?v=MoZ0cJ6U3xM",
//   "The Conjuring": "https://www.youtube.com/watch?v=k10ETZ41q5o",
//   "Stranger Things": "https://www.youtube.com/watch?v=mnd7sFt5c3A",
//   "DARK": "https://www.youtube.com/watch?v=ESEUoa-mz2c",
//   "Wednesday": "https://www.youtube.com/watch?v=Di310WS8zLk",
//   "Breaking Bad": "https://www.youtube.com/watch?v=HhesaQXLuRY",
//   "Death Note": "https://www.youtube.com/watch?v=IGEzJX9g1V0",
//   "Insidious": "https://www.youtube.com/watch?v=zuZnRUcoWos",
//   "Prison Break": "https://www.youtube.com/watch?v=AL9zLctDJaU",
//   "Avatar": "https://www.youtube.com/watch?v=5PSNL1qE6VY",
//   "Game of Thrones": "https://www.youtube.com/watch?v=BpJYNVhGf1s",
//   "Friends": "https://www.youtube.com/watch?v=hDNNmeeJs1Q",
//   "The Sandman": "https://www.youtube.com/watch?v=83ClbRPRDXU",
//   "True Detective": "https://www.youtube.com/watch?v=fVQUcaO4AvE",
//   "Avengers": "https://www.bing.com/videos/riverview/relatedvideo?q=the+avangers+trailer&mid=A6D0720ABA736362100CA6D0720ABA736362100C&FORM=VIRE"
// };

// const fetchFromAPI = async (params) => {
//   try {
//     const url = `${BASE_URL}?apikey=${API_KEY}&${params}`;
//     const response = await fetch(url);

//     if (!response.ok) {
//       throw new Error(`HTTP error: ${response.status}`);
//     }
//     return await response.json();
//   } catch (error) {
//     console.error('API Fetch Error:', error);
//     return null;
//   }
// };

// // 🎬 Step 2: Add trailer field in transformed movie
// const transformMovieData = (movie) => ({
//   imdbID: movie.imdbID || movie.id?.toString() || 'N/A',
//   Title: movie.Title || 'Unknown Title',
//   Poster: movie.Poster && movie.Poster !== 'N/A'
//     ? movie.Poster
//     : 'https://via.placeholder.com/300x450?text=No+Poster',
//   Year: movie.Year || 'N/A',
//   imdbRating: movie.imdbRating || 'N/A',
//   Plot: movie.Plot || 'No description available.',
//   Trailer: TRAILER_LINKS[movie.Title] || null  // ✅ Added trailer link
// });

// export const omdbApi = {
//   getTrendingMovies: async () => {
//     const popularMovies = [
//       'Inception', 'The Dark Knight', 'Interstellar', 'The Matrix', 'Panchayat',
//       'The Conjuring', 'Stranger Things', 'DARK', 'Wednesday', 'Breaking Bad',
//       'Death Note', 'Insidious', 'Prison Break', 'Avatar', 'Game of Thrones',
//       'Friends', 'The Sandman', 'True Detective', 'Avengers'
//     ];

//     const movies = [];
//     for (const title of popularMovies) {
//       const data = await fetchFromAPI(`t=${title}`);
//       if (data && data.Response === 'True') {
//         movies.push(transformMovieData(data));
//       }
//       if (movies.length >= 40) break;
//     }
//     return movies;
//   },

//   searchMovies: async (query) => {
//     if (!query) return [];
//     const data = await fetchFromAPI(`s=${encodeURIComponent(query)}`);
//     if (data && data.Response === "True" && data.Search) {
//       return data.Search.map(transformMovieData);
//     }
//     return [];
//   },

//   getMovieById: async (imdbID) => {
//     if (!imdbID) return null;
//     const data = await fetchFromAPI(`i=${imdbID}&plot=full`);
//     return data && data.Response === 'True' ? transformMovieData(data) : null;
//   }
// };

// export default omdbApi;
const API_KEY = 'f6e9905e'; 
const BASE_URL = 'http://www.omdbapi.com/';

// 🎬 Step 1: Add trailer links for each movie
const TRAILER_LINKS = {
  "Inception": "https://www.youtube.com/watch?v=YoHD9XEInc0",
  "The Dark Knight": "https://www.youtube.com/watch?v=EXeTwQWrcwY",
  "Interstellar": "https://www.youtube.com/watch?v=zSWdZVtXT7E",
  "The Matrix": "https://www.youtube.com/watch?v=vKQi3bBA1y8",
  "Panchayat": "https://www.youtube.com/watch?v=MoZ0cJ6U3xM",
  "The Conjuring": "https://www.youtube.com/watch?v=k10ETZ41q5o",
  "Stranger Things": "https://www.youtube.com/watch?v=mnd7sFt5c3A",
  "DARK": "https://www.youtube.com/watch?v=ESEUoa-mz2c",
  "Wednesday": "https://www.youtube.com/watch?v=Di310WS8zLk",
  "Breaking Bad": "https://www.youtube.com/watch?v=HhesaQXLuRY",
  "Death Note": "https://www.youtube.com/watch?v=IGEzJX9g1V0",
  "Insidious": "https://www.youtube.com/watch?v=zuZnRUcoWos",
  "Prison Break": "https://www.youtube.com/watch?v=AL9zLctDJaU",
  "Avatar": "https://www.youtube.com/watch?v=5PSNL1qE6VY",
  "Game of Thrones": "https://www.youtube.com/watch?v=BpJYNVhGf1s",
  "Friends": "https://www.youtube.com/watch?v=hDNNmeeJs1Q",
  "The Sandman": "https://www.youtube.com/watch?v=83ClbRPRDXU",
  "True Detective": "https://www.youtube.com/watch?v=fVQUcaO4AvE",
  "Avengers": "https://www.youtube.com/watch?v=eOrNdBpGMv8"
};

const fetchFromAPI = async (params) => {
  try {
    const url = `${BASE_URL}?apikey=${API_KEY}&${params}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API Fetch Error:', error);
    return null;
  }
};

// 🎬 Step 2: Add trailer field in transformed movie
const transformMovieData = (movie) => ({
  imdbID: movie.imdbID || movie.id?.toString() || 'N/A',
  Title: movie.Title || 'Unknown Title',
  Poster: movie.Poster && movie.Poster !== 'N/A'
    ? movie.Poster
    : 'https://via.placeholder.com/300x450?text=No+Poster',
  Year: movie.Year || 'N/A',
  imdbRating: movie.imdbRating || 'N/A',
  Plot: movie.Plot || 'No description available.',
  Trailer: TRAILER_LINKS[movie.Title] || null  // ✅ Added trailer link
});

export const omdbApi = {
  getTrendingMovies: async () => {
    const popularMovies = [
      'Inception', 'The Dark Knight', 'Interstellar', 'The Matrix', 'Panchayat',
      'The Conjuring', 'Stranger Things', 'DARK', 'Wednesday', 'Breaking Bad',
      'Death Note', 'Insidious', 'Prison Break', 'Avatar', 'Game of Thrones',
      'Friends', 'The Sandman', 'True Detective', 'Avengers'
    ];

    // ✅ Fire all API calls in parallel
    const promises = popularMovies.map(title => fetchFromAPI(`t=${title}`));
    const results = await Promise.all(promises);

    // ✅ Filter valid results and transform
    return results
      .filter(data => data && data.Response === 'True')
      .map(transformMovieData)
      .slice(0, 40); // still cap at 40 if needed
  },

  searchMovies: async (query) => {
    if (!query) return [];
    const data = await fetchFromAPI(`s=${encodeURIComponent(query)}`);
    if (data && data.Response === "True" && data.Search) {
      return data.Search.map(transformMovieData);
    }
    return [];
  },

  getMovieById: async (imdbID) => {
    if (!imdbID) return null;
    const data = await fetchFromAPI(`i=${imdbID}&plot=full`);
    return data && data.Response === 'True' ? transformMovieData(data) : null;
  }
};

export default omdbApi;
