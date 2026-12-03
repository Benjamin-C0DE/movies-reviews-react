import { useEffect, useState } from "react";
import { Link } from "react-router";

type Movie = {
    id: number;
    title: string;
    posterUrl: string;
    runtimeMinutes: number;
    releaseDate: string;
    genre: string;
    audienceRating: string;
};
export default function Home() {
    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {
        fetch("https://localhost:7288/api/movies") // Replace get the Api Json data
            .then(response => response.json())
            .then(data => {
                setMovies(data);
            })
            .catch(error => {
                console.error(error);
            });
    }, []);

    return (
        <>
            <header className="bg-dark text-white p-4">
                <h1>Movie Reviews</h1>
            </header>

            <main className="container mt-4">
                <h2>Home Page</h2>

                {movies.map(movie => (
                    <div key={movie.id}>
                        <p>ID: {movie.id}</p>
                        <p>Title: <Link to={`/movies/${movie.id}`}> {movie.title}</Link></p>
                        <p>Genre: {movie.genre}</p>
                        <p>Rating: {movie.audienceRating}</p>
                        <hr />
                    </div>
                ))}
            </main>

            <footer className="bg-light text-center p-3 mt-5">
                Movie Reviews - INET2005
            </footer>
        </>
    )
}