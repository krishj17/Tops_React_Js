import { collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react"
import { db } from "../firebase";

function PlaylistEditor() {
    const [playlists, setPlaylists] = useState([]);
    const [playlist, setPlaylist] = useState({});

    const itemRef = collection(db, "playlists");

    useEffect(()=>{
        async function fetchData(){
            const snapshot = await getDocs(itemRef);
            setPlaylists( snapshot.docs.map((doc)=> ({id:doc.id, ...doc.data()})) )
        }
        fetchData();
    }, [])

    async function handleUpdate(){
        try {
            const itemDoc = doc(db, "playlists", playlist.id);
            await updateDoc(itemDoc, {name: playlist.name});
            setPlaylists(playlists.map(p => p.id === playlist.id ? {...p, name: playlist.name} : p));
        } catch (error) {
            console.log(error);
        }
    }

    async function handleDelete(id){
        if(!window.confirm("Delete?")) return;
        try {
            await deleteDoc(doc(db, "playlists", id));
            setPlaylists(playlists.filter(p => p.id !== id));
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <div>
                <h3>Edit</h3>
                <input type="text" value={playlist.name} onChange={(e)=> setPlaylist({...playlist, name:e.target.value})} />
                <button onClick={handleUpdate}>Edit</button>
            </div>
            <div>
                <h3>All Playlists</h3>
                <table className="bg-amber-200 border">
                    <thead>
                        <tr>
                            <td className="border p-1">Name</td>
                            <td className="border p-1">Action</td>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            playlists &&
                            playlists.map((item)=>(
                                <tr key={item.id}>
                                    <td className="border p-1">{item.name}</td>
                                    <td className="border p-1">
                                        <button onClick={()=> setPlaylist(item)}>Edit</button>
                                        <button onClick={()=> handleDelete(item.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default PlaylistEditor