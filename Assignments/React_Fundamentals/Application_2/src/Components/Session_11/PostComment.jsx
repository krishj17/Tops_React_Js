import { useState } from "react";
import axios from "axios";

function PostComment() {
    const [username, setUsername] = useState("");
    const [comment, setComment] = useState("");
    const [formResp, setFormResp] = useState("");

    async function saveComment(){
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/comments", {
                username: username,
                comment: comment
            });
            if(response.status == 201){
                setFormResp("Comment created")
            }
            setUsername("");
            setComment("");
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <h1 className="text-2xl">Add Comment</h1>
            <div className="w-max">
                <div className="flex flex-col">
                    <input type="text" placeholder="Username"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                        onChange={(e)=> setUsername(e.target.value)}
                        value={username}
                    />
                    <input type="text" placeholder="Comment Description"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                        onChange={(e)=> setComment(e.target.value)}
                        value={comment}
                    />
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    onClick={()=> {
                        saveComment()
                    }}
                    >Add</button>
                </div>
            </div>
            <span>{formResp}</span>
        </div>
    )
}

export default PostComment