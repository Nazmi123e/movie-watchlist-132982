import { movies } from '../utils/movies'

function MoviesPage() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Movies</h1>

            <div className="space-y-4">
                {movies.map((movie) => (
                    <div key={movie.id} className="border p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">{movie.title}</h2>
                        <p>Director: {movie.director}</p>
                        <p>Genre: {movie.genre}</p>
                        <p>
                            Watched: {movie.watched ? 'Yes' : 'No'}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage