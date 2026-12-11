/*
Deatils page:

|poster|
|title|
|average audience rating|
----
|runtime|
|release date|
|critic reviews| carousel list as well to reduce page size
*/

import { useParams } from "react-router"
export default function MovieDetails() {
    const { id } = useParams()

    return (
        <main className="container mt-4">

            <h1>Movie Details</h1>

            <p>Movie ID: {id}</p>

            <section className="row mt-4">

                <div className="col-md-4">
                    <div
                        style={{
                            width: "100%",
                            height: "500px",
                            backgroundColor: "#ddd",
                        }}>
                        Poster Here
                    </div>
                </div>

                <div className="col-md-8">
                    <h2>Movie Title</h2>

                    <p>
                        Genre • PG-13
                    </p>

                    <p>
                        Movie synopsis goes here.
                    </p>

                    <h3>Average Rating: 4 / 5</h3>

                    <div className="row mt-4">

                        <div className="col">
                            <strong>Runtime</strong>
                            <p>120 min</p>
                        </div>

                        <div className="col">
                            <strong>Release Date</strong>
                            <p>October 11, 2025</p>
                        </div>

                    </div>
                </div>
            </section>

            <section className="mt-5">
                <h2>Critic Reviews</h2>

                <div className="card mb-3">
                    <div className="card-body">
                        <h5>Cara</h5>
                        <p>Rating: 5 / 5</p>
                        <p>Amazing movie!</p>
                    </div>
                </div>

                <div className="card mb-3">
                    <div className="card-body">
                        <h5>John</h5>
                        <p>Rating: 4 / 5</p>
                        <p>I liked it a lot.</p>
                    </div>
                </div> 

            </section>
        </main>
    )
}