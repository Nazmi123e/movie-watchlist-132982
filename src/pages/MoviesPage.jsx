import { useState } from 'react'
import { movies as initialMovies } from '../utils/movies'

function MoviesPage() {
    const [movies, setMovies] = useState(initialMovies)

    const [title, setTitle] = useState('')
    const [director, setDirector] = useState('')
    const [genre, setGenre] = useState('')
    const [watched, setWatched] = useState(false)

    const addMovie = (e) => {
        e.preventDefault()

        if (!title.trim() || !director.trim()) {
            alert('Title and Director are required')
            return
        }

        const newMovie = {
            id: Date.now(),
            title,
            director,
            genre,
            watched,
        }

        setMovies([...movies, newMovie])

        setTitle('')
        setDirector('')
        setGenre('')
        setWatched(false)
    }

    const toggleWatched = (id) => {
        setMovies(
            movies.map((movie) =>
                movie.id === id
                    ? { ...movie, watched: !movie.watched }
                    : movie
            )
        )
    }

    const deleteMovie = (id) => {
        setMovies(movies.filter((movie) => movie.id !== id))
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Movies
            </h1>

            <form
                onSubmit={addMovie}
                className="mb-8 space-y-3 border p-4 rounded"
            >
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border p-2 w-full"
                />

                <input
                    type="text"
                    placeholder="Director"
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                    className="border p-2 w-full"
                />

                <input
                    type="text"
                    placeholder="Genre"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="border p-2 w-full"
                />

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={watched}
                        onChange={(e) => setWatched(e.target.checked)}
                    />
                    Watched
                </label>

                <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Add Movie
                </button>
            </form>

            <div className="space-y-4">
                {movies.map((movie) => (
                    <div
                        key={movie.id}
                        className="border p-4 rounded shadow"
                    >
                        <h2 className="text-xl font-semibold">
                            {movie.title}
                        </h2>

                        <p>Director: {movie.director}</p>
                        <p>Genre: {movie.genre}</p>
                        <p>
                            Watched: {movie.watched ? 'Yes' : 'No'}
                        </p>

                        <div className="mt-3 flex gap-2">
                            <button
                                onClick={() => toggleWatched(movie.id)}
                                className="bg-blue-600 text-white px-3 py-1 rounded"
                            >
                                Toggle Watched
                            </button>

                            <button
                                onClick={() => deleteMovie(movie.id)}
                                className="bg-red-600 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage