import { useParams } from "react-router"
export default function MovieDetails() {
    const { id } = useParams()

    return (
        <div>
            <h1>Movie Details</h1>
            <p>Movie ID: {id}</p>
            <p>"8. In the 'movie details' component, display the ID of the movie that was clicked."</p>
        </div>
    )
}