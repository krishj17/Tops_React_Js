
function FollowerList() {
    const followers = ['adele', 'hans', 'ramin'];
    return (
        <div>
            <h2 className="text-xl font-bold">Followers</h2>
            <ul className="list-inside list-disc">
                {followers.length>0
                    ?
                        followers.map((follower, idx)=>(
                            <li key={idx}>{follower}</li>
                        ))
                    :
                        <p>No Followers Yet</p>
                }   
            </ul>
        </div>
    )
}

export default FollowerList