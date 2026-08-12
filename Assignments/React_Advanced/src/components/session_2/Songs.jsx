import { useFetchData } from "./useFetchData";

function Songs() {
    const { loading, data, error } = useFetchData();
    if(loading){
        return ( 
            <div>Loading Songs...</div>
        );
    };

    return (
        <div>
            {
                !error
                ?
                    data.slice(0,7).map((song)=>(
                        <div key={song.id} className="w-60 p-3 border rounded-lg shadow-sm">
                            <h3 className="font-bold truncate mt-2">{song.title}</h3>
                        </div>
                    ))
                :
                    <div>Error occured while fetching songs.</div>
            }
        </div>
    )
}

export default Songs