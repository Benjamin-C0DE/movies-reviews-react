/* want to do

Design HEAVLILY ispired by a figma propt

Design:
"carousel" list of the movies.
first carousel is sorted by release date, the following carousel is sorted by each Genre available, and the last carousel is sorted by top audience rating averages

| All movies (sorted by release date)|
| {movie 1} {movie 2} {movie 3} {movie 4} {movie 5} |

|Action|
| {movie 1} {movie 2} {movie 3} {movie 4} {movie 5} |

|Comedy|
| {movie 1} {movie 2} {movie 3} {movie 4} {movie 5} |
...(continues for each genre))

image folder [check]
Have hero page image. [check]
Click the movie poster to go to the movie details page. [check]

Deatils: [design to do next check in or after check in 8]
has the Poster, title, average audience rating as the first line because those are the most important things to know about a movie.
Then the runtime, release date, and a list of idivudual reviews with the review details, the reviewer's name, and the review date.
|post|
|title|
|average audience rating|
----
|runtime|
|release date|
|critic reviews| <- might make this a carousel list as well to reduce page size


details for check 8. "In the 'movie details' component, display the ID of the movie that was clicked." 
so right now displays the ID of the movie that was clicked on the movie details.

*/

// imports
import { useEffect, useState} from "react";
import { Link } from "react-router";
// import for the logo and hero image
import strawberryLogo from "../Images/Srawberry_Icon.png";
import heroImage from "../Images/Strawberry_Hero_image.png";

// type definitions for Movie and Review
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

// 
export default function Home() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [movieRatings, setMovieRatings] = useState<Record<number, number>>({});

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
    // -- Fuctions and handlers --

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
    /*
    Is a sprint 4 requirement but wanted to get it done foe desing purposes. 
    The average rating is displayed on the movie cards in the carousels.
    */ 

    // function to handle the mouse wheel event for horizontal scrolling of the carousel
    function handleWheel(event: React.WheelEvent<HTMLDivElement>) {
        const container = event.currentTarget;

        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
            container.scrollLeft += event.deltaY;
        }
    }

    // Sort the movies by release date in descending order (newest first)
    const newestMovies = [...movies].sort(
        (a, b) =>
            new Date(b.releaseDate).getTime() -
            new Date(a.releaseDate).getTime()
    );

    // Get unique genres from the movies list and sorts alphabetically for the genre carousels
    const genres = [...new Set(movies.map(movie => movie.genre))]
        .sort();

    // handles the mapping of genre names to their corresponding titles for display in the genre carousels
    const genreTitles: Record<string, string> = {
        Action: "Action Packed Picks",
        Adventure: "Adventure Awaits",
        Animation: "Freshly Animated",
        Comedy: "Berry Funny Business",
        Documentary: "Documenting the Patch",
        Drama: "Dramatic Delights",
        Family: "Family sized batch",
        Fantasy: "Fantastical Flavors",
        Historical: "A Taste of History",
        Horror: "Spoiled Horroricly",
        Musical: "Berry Musical",
        Romance: "Love at First Bite",
        "SCI-FI": "Fresh From The Future",
        Thriller: "Suspensefully Spoiled",
        War: "Battle Tested Favorites",
        Western: "The Wild Berry West"
        /* 
        would have to add more genres here if admin site adds more genres.
        Have these for now for the sake of design
        */
    };

    // ^^ Fuctions and handlers ^^
    return (// the main container div with a minimum height of 100vh and a flex column layout
        <div style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#160B0C", 
            color: "#FFF9ED" 
        }}>
            
            <header // the header section. Should have a background image
                style={{
                    backgroundImage: `url('${heroImage}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "650px",
                    position: "relative"
                }}>

                <div // Dark Overlay
                    style={{
                        position: "absolute",
                        inset: 0,
                    }}/>

                <div // Top Navigation Bar with logo and title
                    style={{
                        position: "relative",
                        zIndex: 2,
                        display: "flex",
                        alignItems: "center",
                        padding: "25px 50px",
                        borderBottom: "1px solid rgba(255,255,255,0.1)"
                    }}>

                    <img
                        src={strawberryLogo}
                        alt="Logo"
                        style={{
                            width: "50px",
                            height: "50px"
                        }}/>

                    <h2
                        style={{
                            marginLeft: "15px",
                            marginBottom: 0,
                            fontFamily: "Georgia, serif",
                            fontWeight: "bold"
                        }}>

                        <span style={{ color: "#FFF9ED" }}>Spoiled</span>{" "}
                        <span style={{ color: "#E24750" }}>Strawberries</span>

                    </h2>
                </div>
    
                <div // Hero image content
                    style={{
                        position: "relative",
                        zIndex: 2,
                        paddingLeft: "50px",
                        paddingTop: "140px",
                        maxWidth: "650px"
                    }}>

                    <p
                        style={{
                            color: "#F06A6E",
                            textTransform: "uppercase",
                            letterSpacing: "5.5px",
                            marginBottom: "30px"
                        }}>
                        --- Tonight's Featured Pick ---
                    </p>

                    <h1
                        style={{
                            fontSize: "3.5rem",
                            lineHeight: "0.90",
                            fontFamily: "Georgia, serif",
                            marginBottom: "10px"
                        }}>

                        <span style={{ color: "#FFF9ED" }}>Some films are ripe.</span>
                        <br/>
                        <span style={{ color: "#F06A6E" }}>Some reviews are not. </span>
                    </h1>

                    <p
                        style={{
                            color: "#D6C4BB",
                            fontSize: "1.5rem",
                            lineHeight: "0.9",
                            maxWidth: "550px"
                        }}>
                        Discover what's fresh, what's not,
                        and everything worth watching in between.
                    </p>
                </div>
            </header>

            <main
                className="container mt-4"
                style={{
                flex: 1
                }}>

                <h2
                    style={{
                        color: "#FFF9ED",
                        textAlign: "center",
                        marginBottom: "30px"
                    }}>

                    <img
                        src={strawberryLogo}
                        alt="Logo"
                        style={{
                            width: "50px",
                            height: "50px"
                        }} />
                    View all movies from the Vine
                </h2>

                <br/>

                <div
                    // ref to the carousel div for horizontal scrolling
                    onWheel={handleWheel}
                    style={{
                        display: "flex",
                        overflowX: "auto",
                        overflowY: "hidden",
                        gap: "20px",
                        paddingBottom: "20px",
                        overscrollBehavior: "contain"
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
                                    backgroundColor: "#291719",
                                    border: "2px solid #789246",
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

                                <h5
                                    className="mb-2"
                                    style={{
                                        color: "#F7E8D2",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        gap: "8px"
                                    }}>

                                    <img
                                        src={strawberryLogo}
                                        alt="Rating"
                                        style={{
                                            width: "28px",
                                            height: "28px"
                                        }}/>
                                    
                                    {movieRatings[movie.id]?.toFixed(1) ?? "0"} / 5.0
                                </h5>

                                <h4>
                                    {movie.title}
                                </h4>
                            </div>
                        </Link>
                    ))}
                </div>


                {genres.map(genre => ( // map over the unique genres to create a carousel for each genre. Action, Comedy, Drama, etc.
                    <div key={genre}>

                        <h2
                            style={{
                                color: "#FFF9ED",
                                marginTop: "50px",
                                marginBottom: "20px"
                            }}>
                        
                            <img
                                src={strawberryLogo}
                                alt="Logo"
                                style={{
                                    width: "32px",
                                    height: "32px",
                                    marginRight: "10px"
                                }}/>
                            
                            {genreTitles[genre] ?? genre /*for custom genre titles*/} 
                        </h2>

                        <div // ref to the carousel div for horizontal scrolling
                            onWheel={handleWheel}
                            style={{
                                display: "flex",
                                overflowX: "auto",
                                gap: "20px",
                                paddingBottom: "20px",
                                overscrollBehavior: "contain"
                            }}>
                        
                            {movies
                                .filter(movie => movie.genre === genre)
                                .sort((a, b) =>
                                    new Date(b.releaseDate).getTime()-
                                    new Date(a.releaseDate).getTime())
                                .map(movie => ( // create a card for each movie in the carousel
                                
                                <Link
                                    key={movie.id}
                                    to={`/movies/${movie.id}`}
                                    style={{
                                        textDecoration: "none",
                                        color: "white"
                                        }}>

                                    <div
                                        className="text-center"
                                        style={{
                                            width: "260px",
                                            height: "500px",
                                            backgroundColor: "#291719",
                                            border: "2px solid #789246",
                                            padding: "25px",
                                            borderRadius: "12px",
                                            cursor: "pointer"
                                        }}>

                                        <img // poster image of the movie
                                            className="mb-2"
                                            src={movie.posterUrl}
                                            alt={movie.title}
                                            style={{
                                                width: "200px",
                                                height: "300px",
                                                objectFit: "cover"
                                            }}/>

                                        <h5 // average audience rating of the movie
                                            className="mb-2"
                                            style={{
                                                color: "#F7E8D2",
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                gap: "8px"
                                            }}>

                                        <img
                                            src={strawberryLogo}
                                            alt="Rating"
                                            style={{
                                                width: "28px",
                                                height: "28px"
                                            }} />

                                            {movieRatings[movie.id]?.toFixed(1) ?? "0"} / 5.0
                                        </h5>

                                        <h4>{movie.title}</h4>
                                    </div>
                                </Link>        

                            ))}
                        </div>
                    </div>
                ))}
            </main>

            <footer
                style={{
                    backgroundColor: "#170809", // Deep Cocoa
                    color: "#8E736C",           // Muted Brown
                    textAlign: "center",
                    padding: "20px",
                    marginTop: "50px",
                    borderTop: "1px solid #4D2928"
                }}>
                Spoiled Strawberries |  INET2005
            </footer>
        </div>
    )
}
/* 
List of my colours(suggest by figma's ai mock up). to be used for later design purposes. 

#170809 | Deep Cocoa
#291719 | Dark Berry
#4D2928 | Wine Brown
#E24750 | Strawberry Red
#F06A6E | Soft Strawberry
#FFF9ED | Vanilla Cream
#F7E8D2 | Warm Cream
#D6C4BB | Muted Cream
#8E736C | Muted Brown
#789246 | Leaf Green
*/