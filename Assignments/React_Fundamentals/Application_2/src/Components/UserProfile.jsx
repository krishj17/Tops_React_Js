
function UserProfile({username, followers, profilePic}) {
  return (
    <div className="m-4 p-3 border-2 inline-block rounded-2xl">
        <div>
            <img src={profilePic} alt="" height={"100px"} width={"100px"} className="rounded-full" />
        </div>
        <div className="text-lg font-medium text-center">
            {username}
        </div>
        <div>
            Followers: {followers}
        </div>
    </div>
  )
}

export default UserProfile