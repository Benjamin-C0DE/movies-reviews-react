/*
Deatils page:

back button to go back to home page.

|poster|
|title|
|average audience rating|
----
|runtime|
|release date|
|critic reviews| carousel list as well to reduce page size
*/

import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";

// type definitions for Movie and Review
type Review = {
    rating: number;
    description: string;
    reviewer: string;
    createdDate: string;
};

type Movie = {
    id: number;
    title: string;
    synopsis: string;
    posterUrl: string;
    runtimeMinutes: number;
    releaseDate: string;
    genre: string;
    audienceRating: string;
    reviews: Review[];
};

export default function MovieDetails() {
    const { id } = useParams()

    const [movie, setMovie] = useState<Movie | null>(null);

    useEffect(() => {
        fetch(`https://nscc-moviesapi-benlackie-e8ctdkfvh4fhfsc4.westus3-01.azurewebsites.net/api/movies/${id}`) 
            .then(response => response.json())
            .then(data => {
                setMovie(data);
            })
            .catch(error => {
                console.error(error);
            });
    }, [id]);

    if (!movie) {
        return <p>Loading...</p>;
    }

    return (
        <main className="container mt-4">
            <Link
                to="/"
                style={{
                    color: "#8E736C",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    letterSpacing: "2px"
                }}>
                Back to Films
            </Link>
            <section className="row mt-4">  
                <div className="col-md-4">
                    
                    <div
                        style={{
                            width: "100%",
                            height: "500px",
                            backgroundColor: "#ddd",
                        }}>
                        <img
                            src={movie.posterUrl}
                            alt={movie.title}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover"
                            }}/>
                    </div>
                </div>

                <div className="col-md-8">
                    <h2>{movie.title}</h2>

                    <p>
                        {movie.genre} | {movie.audienceRating}
                    </p>

                    <p>
                        {movie.synopsis}
                    </p>

                    <h3>Average Rating: {movie.reviews.length > 0 ?
                        (movie.reviews.reduce(
                            (sum, review) => sum + review.rating, 0) /
                            movie.reviews.length).toFixed(1) : 0} / 5
                    </h3>

                    <div className="row mt-4">

                        <div className="col">
                            <strong>Runtime</strong>
                            <p>{movie.runtimeMinutes} Minutes</p>
                        </div>

                        <div className="col">
                            <strong>Release Date</strong>
                            <p>{new Date(movie.releaseDate).toLocaleDateString()}</p>
                        </div>

                    </div>
                </div>
            </section>

            <section className="mt-5">
                <h2>Critic Reviews</h2>

                {movie.reviews.map((review, index) => (

                    <div
                        key={index}
                        className="card mb-3">
                    
                        <div className="card-body">

                            <h5>Review By {review.reviewer}</h5>

                            <p>
                                Rating: {review.rating} / 5
                            </p>

                            <p>
                                {review.description}
                            </p>
                        </div>

                    </div>

                ))}

            </section>
        </main>
    )
}