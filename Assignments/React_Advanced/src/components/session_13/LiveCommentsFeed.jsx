import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase";

function LiveCommentsFeed() {
    const [comments, setComments] = useState([]);
    const itemRef = collection(db, "comments");

    useEffect(() => {
        const qry = query(itemRef, orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(qry, (snapshot) => {
            setComments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        });
        return () => unsubscribe();
    }, []);

    return (
        <div>
            <h3>Live Comments</h3>
            <table className="bg-amber-200 border">
                <thead>
                    <tr>
                        <td className="border p-1">User</td>
                        <td className="border p-1">Comment</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        comments &&
                        comments.map((item) => (
                            <tr key={item.id}>
                                <td className="border p-1">{item.username}</td>
                                <td className="border p-1">{item.text}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

export default LiveCommentsFeed;
