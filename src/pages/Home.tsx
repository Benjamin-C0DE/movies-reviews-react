/* DO TO
Design:
"carousel" list of the movies.
first carousel is sorted by release date, the following carousel is sorted by each Genre available, and the last carousel is sorted by top audience rating averages

| new movies |
| {movie 1} {movie 2} {movie 3} {movie 4} {movie 5} |

|Action|
| {movie 1} {movie 2} {movie 3} {movie 4} {movie 5} |

|Comedy|
| {movie 1} {movie 2} {movie 3} {movie 4} {movie 5} |
...

Would like have a hero page image.
Click the movie poster to go to the movie details page.

Deatils:
has the Poster, title, average audience rating as the first line because those are the most important things to know about a movie.
Then the runtime, release date, and a list of idivudual reviews with the review details, the reviewer's name, and the review date.

*/

// imports
import { useEffect, useState, useRef } from "react";
import { Link } from "react-router";


type Movie = {
    id: number;
    title: string;
    synopsis: string;
    posterUrl: string;
    runtimeMinutes: number;
    releaseDate: string;
    genre: string;
    audienceRating: string;
    reviews?: Review[];
};

type Review = {
    rating: number;
    description: string;
    reviewer: string;
    createdDate: string;
};

export default function Home() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [movieRatings, setMovieRatings] = useState<Record<number, number>>({});
    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetch("https://nscc-moviesapi-benlackie-e8ctdkfvh4fhfsc4.westus3-01.azurewebsites.net/api/movies") // The movies ApI endpoint
            .then(response => response.json())
            .then(data => {
                setMovies(data);

                data.forEach(async (movie: Movie) => {
                    const response = await fetch(
                        `https://nscc-moviesapi-benlackie-e8ctdkfvh4fhfsc4.westus3-01.azurewebsites.net/api/movies/${movie.id}` // The movie details API endpoint
                    );
                    const details: Movie = await response.json();
                    const average = getAverageRating(details.reviews || []);
                    setMovieRatings(current => ({
                        ...current,
                        [movie.id]: average
                    }));
                });
            })

            .catch(error => {
                console.error(error);
            });
    }, []);

    // function to calculate the average rating of a movie based on its reviews
    function getAverageRating(reviews: Review[]): number {

        if (reviews.length === 0) {
            return 0;
        }

        const total = reviews.reduce(
            (sum, review) => sum + review.rating,0
        );

        return total / reviews.length;
    }

    // function to handle the mouse wheel event for horizontal scrolling of the carousel
    function handleWheel(event: React.WheelEvent) {

        if (carouselRef.current) {
            event.preventDefault();

            carouselRef.current.scrollLeft += event.deltaY;
        }
    }

    // Sort the movies by release date in descending order (newest first)
    const newestMovies = [...movies].sort(
        (a, b) =>
            new Date(b.releaseDate).getTime() -
            new Date(a.releaseDate).getTime()
    );
 
    return (
        // the main container div with a minimum height of 100vh and a flex column layout
        <div style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            color: "#637F35"
        }}>

            <header className="bg-dark text-white p-4">
                <h1>Movie Reviews</h1>
            </header>

            <main className="container mt-4"
                style={{
                flex: 1
                }}>

                <h2>Fresh From The Vine</h2>
                <br />

                <div
                    // ref to the carousel div for horizontal scrolling
                    ref={carouselRef}
                    onWheel={handleWheel}
                    style={{
                        display: "flex",
                        overflowX: "auto",
                        gap: "20px",
                        paddingBottom: "20px"
                    }}>
                    {newestMovies.map(movie => (

                        // Link to the movie details page with the movie ID in the URL
                        <Link
                            key={movie.id} 
                            to={`/movies/${movie.id}`}
                            style={{textDecoration: "none",color: "white" }} > 
                            
                            <div className="text-center"
                                style={{
                                    width: "260px",
                                    height: "500px",
                                    backgroundColor: "#637F35",
                                    padding: "25px",
                                    borderRadius: "12px",
                                    cursor: "pointer"
                                }}>

                                <img
                                    className="mb-2"
                                    src={movie.posterUrl} 
                                    alt={movie.title}
                                    style={{
                                        width: "200px",
                                        height: "300px",
                                        objectFit: "cover"
                                        }}  
                                 />

                                <h5 className="mb-2">
                                    {
                                        movieRatings[movie.id]?.toFixed(1) ?? "0"
                                    } / 5.0
                                </h5>

                                <h4>
                                    {movie.title}
                                </h4>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>

            <footer className="bg-light text-center p-3 mt-5">
                Movie Reviews - INET2005
            </footer>
        </div>
    )
}