import { BrowserRouter, Routes, Route } from "react-router"

import Home from "./pages/Home"
import MovieDetails from "./pages/MovieDetails"

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movies/:id" element={<MovieDetails />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
