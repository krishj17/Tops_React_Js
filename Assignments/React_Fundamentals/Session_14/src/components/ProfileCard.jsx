import { useContext } from "react";
import { UserContext } from "../Contexts";

function ProfileCard() {
    const user = useContext(UserContext);

    return (
        <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm max-w-sm mx-auto">
            <img src={user.profile_pic} alt={user.name} className="w-24 h-24 rounded-full object-cover border-2 border-gray-100 shadow-sm mb-4" />
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">{user.bio}</p>
        </div>
    );
}

export default ProfileCard;
