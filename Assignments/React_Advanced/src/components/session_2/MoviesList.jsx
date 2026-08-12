import { useTrendingMovies } from "./useTrendingMovies"

function MoviesList() {
    const { loading, data, error } = useTrendingMovies();
    if(loading){
        return ( 
            <div>Loading Movies...</div>
        );
    };

    return (
        <div className="flex flex-wrap">
            {
                !error
                ?
                    data.slice(0,7).map((movie)=>(
                        <div key={movie.id} className="w-60 p-3 border rounded-lg shadow-sm">
                            <img src={movie.posterURL} alt={movie.title} className="h-36 mx-auto object-contain" />
                            <h3 className="font-bold truncate mt-2">{movie.title}</h3>
                        </div>
                    ))
                :
                    <div>Error occured while fetching movies.</div>
            }
            
        </div>
    )
}

export default MoviesList