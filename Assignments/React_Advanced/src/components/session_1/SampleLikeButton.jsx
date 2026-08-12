import { useContext } from "react"
import { UserContext } from "./Context"

function SampleLikeButton() {
    const { userObj } = useContext(UserContext)
    return (
        <>
            <div>
                <div>Name: {userObj.name}</div>
                <div>Email: {userObj.email}</div>
            </div>
        </>
    )
}

export default SampleLikeButton