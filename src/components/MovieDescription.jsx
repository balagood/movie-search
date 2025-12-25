import axios from "axios"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useParams } from "react-router-dom"
import { setLoading, setSelectedMovie } from "../features/movieSlice"

const API_KEY = "61d66495";
const MovieDescription = () =>{
    const {id} = useParams();
    const dispatch = useDispatch()

    const {selectedMovie, loading } = useSelector(
        state => state.movies
    )

    useEffect(() => {
        async function callApi() {
            dispatch(setLoading())
            const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
            try {
                const res = await axios.get(url);
                const data = res.data;
                console.log(data)
                if (data.Response === "True") {
                dispatch(setSelectedMovie(data));
                } else {
                dispatch(setSelectedMovie(null));
                }
            } catch (err) {
                console.error(err);
                dispatch(setSelectedMovie(null));
            }
            //dispatch(setSelectedMovie(data.data.meals[0]))
        }
        callApi()
    }, [id,dispatch])
    

    return(
        <div className="p-6">
            {/* Header row */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-center flex-1 mt-4 text-red-400">Movie Description</h2>
                <Link to="/" className="text-white bg-blue-500 border-8 p-4 rounded-4xl hover:text-white bold mt-4">Back to Homepage</Link>
            </div>

            {/* Loading state */}
            {loading && <p className="text-center text-gray-500">Loading...</p>}

            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 p-6">
                {/* Only render if selectedMovie exists */}
                {selectedMovie && (
                    <>
                    {/* Left: Movie Poster */}
                    <div className="w-full md:w-1/2">
                        <img
                        src={selectedMovie.Poster}
                        alt={selectedMovie.Title}
                        className="w-full h-auto max-h-[500px] object-contain rounded-lg shadow-lg"
                        />
                    </div>

                    {/* Right: Movie Details */}
                    <div className="w-full md:w-1/2 text-center md:text-left">
                        <h2 className="text-3xl font-bold mb-4 text-green-600">{selectedMovie.Title}</h2>
                        <p className="text-gray-700 leading-relaxed text-right">
                        <strong><span className="text-yellow-500">Rating:</span></strong> {selectedMovie.imdbRating} / 10
                        </p>
                        <p className="text-gray-700 mb-2">
                        <strong>Year:</strong> {selectedMovie.Year}
                        </p>
                        <p className="text-gray-700 mb-2">
                        <strong>Released Date:</strong> {selectedMovie.Released}
                        </p>
                        <p className="text-gray-700 mb-2">
                        <strong>Runtime:</strong> {selectedMovie.Runtime}
                        </p>
                        <p className="text-gray-700 mb-2">
                        <strong>Language:</strong> {selectedMovie.Language}
                        </p>
                        <p className="text-gray-700 mb-2">
                        <strong>Genre:</strong> {selectedMovie.Genre}
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                        <strong>Plot:</strong> {selectedMovie.Plot}
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                        <strong>Director:</strong> {selectedMovie.Director}
                        </p>

                        
                    </div>
                    </>
                )}
            </div>
        </div>
                        
    )
}
export default MovieDescription;