import userEvent from "@testing-library/user-event";
import { useState, useEffect } from "react";


const KEY = '43c9f4e0';


const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);


function Loader(){
  return <p className="loader">Loading...</p>
}

function ErrorMessage({message}){
  return <p className="error"><span>☹</span>{message} </p>
}

 function NavBar({children}){
    return(
    <nav className="nav-bar">
    <Logo/>  
    {children}
    </nav>
    )

}

function Search({query, setQuery}){
    
    return (
        <input
          className="search"
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
    )
}



function Logo(){
    return(
         <div className="logo">
          <span role="img">🍿</span>
          <h1>usePopcorn</h1>
        </div>
    )
}

function NumResults({movies}){
  return(<p className="num-results">
          Found <strong>{movies.length}</strong> results
          
        </p>
  )
}



function Main({children}){

    return (
        <main className="main">
        {children}
        </main>
    )
 }
 function MovieList({movies, onSelectMovie}){
     return(
        <ul className="list list-movies">
       
             {movies?.map((movie) => (
            <Movie movie={movie} key={movie.imdbID} onSelectMovie = {onSelectMovie} />
              ))} 
            </ul>
     );

 }

 function Movie ({movie, onSelectMovie}){
  return(
    <li onClick={() => onSelectMovie(movie.imdbID)} >
    <img src={movie.Poster} alt={`${movie.Title} poster`} />
    <h3>{movie.Title}</h3>
    <div>
      <p>
        <span>🗓</span>
        <span>{movie.Year}</span>
      </p>
    </div>
  </li>
  )
 }

function ListBox({children}){
      const [isOpen1, setIsOpen1] = useState(true);
    return(
          <div className="box">
          <button
            className="btn-toggle"
            onClick={() => setIsOpen1((open) => !open)}
          >
            {isOpen1 ? "–" : "+"}
          </button>
          {isOpen1 && children} 
        </div>
    )
 }


 function WatchedBox({watched, selectedId, onCloseMovie}){

 
  const [isOpen2, setIsOpen2] = useState(true);

  

    return(
        <div className="box">
           {selectedId ? (
                  <MovieDetails selectedId={selectedId} onCloseMovie={onCloseMovie}/>
                ) : (
                  <>
                    <WatchedSummary watched={watched} />
                    <button
                      className="btn-toggle"
                      onClick={() => setIsOpen2((open) => !open)}
                    >
                      {isOpen2 ? "–" : "+"}
                    </button>
                    {isOpen2 && (
                      <WatchedMoviesList watched={watched} />
                    )}
                  </>
                )}
        </div>
    )
 }

 
 function WatchedSummary({watched}){
  
    const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
    const avgUserRating = average(watched.map((movie) => movie.userRating));
    const avgRuntime = average(watched.map((movie) => movie.runtime));

  return (
              <div className="summary">
                <h2>Movies you watched</h2>
                <div>
                  <p>
                    <span>#️⃣</span>
                    <span>{watched.length} movies</span>
                  </p>
                  <p>
                    <span>⭐️</span>
                    <span>{avgImdbRating}</span>
                  </p>
                  <p>
                    <span>🌟</span>
                    <span>{avgUserRating}</span>
                  </p>
                  <p>
                    <span>⏳</span>
                    <span>{avgRuntime} min</span>
                  </p>
                </div>
              </div>
  );
 }


 function WatchedMoviesList({watched}){
  return(
    <ul className="list">
      {watched.map((movie) => (
       <WatchedMovie movie={movie} />
      ))}
    </ul>

  )
}

function WatchedMovie({movie}){
  return(
 <li key={movie.imdbID}>
          <img src={movie.Poster} alt={`${movie.Title} poster`} />
          <h3>{movie.Title}</h3>
          <div>
            <p>
              <span>⭐️</span>
              <span>{movie.imdbRating}</span>
            </p>
            <p>
              <span>🌟</span>
              <span>{movie.userRating}</span>
            </p>
            <p>
              <span>⏳</span>
              <span>{movie.runtime} min</span>
            </p>
          </div>
        </li>
  )
}

function  MovieDetails({selectedId, onCloseMovie}){
 const [movie, setMovie] = useState({});
 const {Title: title, Year: year, Poster: poster, Runtime: runtime, imdbRating, Plot: plot, Released: released, Actors: actors, Director: director, Genre: genre} = movie

  useEffect( function(){
    async function getMovieDetails(){
      const res = await fetch(
        `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
      );
      const data = await res.json();
     setMovie(data)

    }

    getMovieDetails();
  })

  return <div className="details">{selectedId}
  <button className="btn-back" onClick={onCloseMovie}>&larr;</button>
  </div>
}
     



export default function App() {

  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("tt0332452")

function handleSelectMovie(id){
 id === selectedId? handleCloseMovie(): setSelectedId(id)
}

function handleCloseMovie(){
  setSelectedId(null);
}


  useEffect(function (){
  async function fetchMovies(){
    try{
    setIsLoading(true);
    setError(""); // always reset the error when starting to fetch for data
    const res = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&s=${query}`);
    if(!res.ok) throw new Error(" Something went wrong with fetching movies");
    const data = await res.json();

    if(data.Response === 'False') throw new Error("Movie not found")
    setMovies(data.Search);
    


    } 
    catch(err){
     console.error(err.message);
     setError(err.message)
     
    }

    finally{
    setIsLoading(false);
    }
    
  }
if(query.length < 2){
  setMovies([]);
  setError('');
  return
}

  fetchMovies();
    


  }, [query])
  return (
    <>
    <NavBar>
        <Search query={query} setQuery={setQuery} />
        <NumResults movies={movies} />
  </NavBar>
  <Main>
    <ListBox>

      {isLoading && <Loader/>}
      {!isLoading && !error && <MovieList movies={movies} onSelectMovie={handleSelectMovie} />}
      {error && <ErrorMessage message={error} />}
     
    </ListBox>

    <WatchedBox watched={watched} selectedId={selectedId}  onCloseMovie={handleCloseMovie}/>
  </Main>


    </>
  );
}
