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
import strawberryLogo from "../Images/Srawberry_Icon.png";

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

    //The handleWheel fuction 
    function handleWheel(event: React.WheelEvent<HTMLDivElement>) {
        const container = event.currentTarget;

        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
            container.scrollLeft += event.deltaY;
        }
    }

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundColor: "#160B0C",
                color: "#F7E8D2",
                padding: "30px",
                paddingBottom: "50px"
                
            }}>
            <main className="container mt-4">
                <div
                    style={{
                        padding: "20px",
                        borderBottom: "1px solid #D6C4BB",
                    }}>
                
                    <Link
                        to="/"
                        style={{
                            color: "#D6C4BB",
                            textDecoration: "none",
                            textTransform: "uppercase",
                            letterSpacing: "2px",
                        }}>
                        Back to Films
                    </Link>
                </div>

                <section className="row mt-4">
                    <div
                        className="col-md-4">
                    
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

                        <p style={{ color: "#E24750" }}> {movie.genre} | Rated {movie.audienceRating}</p>    

                        <p
                            style={{
                                padding: "25px 10px",
                                lineHeight: "1.6",
                                backgroundColor: "#291719",
                                borderColor: "#D6C4BB",
                                borderStyle: "solid",
                                borderWidth: "1px"
                            }}>
                            {movie.synopsis}
                        </p>

                        <h3
                            style={{ padding: "25px 10px",}}>
                               
                            Average Rating: {movie.reviews.length > 0 ?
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

                <section className="mt-5"
                style={{
                    padding: "20px",
                    borderColor: "#D6C4BB",
                    borderTop: "1px solid"
                }}>
                    <h2 style={{padding: "10px"}} >Critic Reviews</h2>

                    <div
                        onWheel={handleWheel}
                        style={{
                            display: "flex",
                            overflowX: "auto",
                            gap: "20px",
                            paddingBottom: "20px",
                            overscrollBehavior: "contain"
                        }}>

                        {movie.reviews.map((review, index) => (

                            <div key={index}
                                style={{
                                    minWidth: "350px",
                                    maxWidth: "350px",
                                    backgroundColor: "#291719",
                                    border: "2px solid #789246",
                                    borderRadius: "12px",
                                    padding: "25px",
                                    color: "#FFF9ED",
                                    flexShrink: 0
                                }}>

                                <h4>Review by {review.reviewer}</h4>       
                                <p
                                    style={{
                                        marginTop: "25px",
                                        fontSize: "1.25rem"
                                    }}>
                                    {review.description}</p>
                                <p
                                    style={{
                                        marginTop: "25px",
                                        fontSize: "1.5rem"
                                    }}>
                                    Rating: {review.rating} / 5
                                </p> 
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    )
}