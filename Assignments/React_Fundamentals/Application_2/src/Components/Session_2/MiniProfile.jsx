import image from '../../assets/image.png'
function MiniProfile() {
    const username = "Krish";
    return (
        <div>
            <img src={image} alt="" height={'100px'} width={'100px'} />
            <div>Name: {username}</div>
            <div>Status: Hello world now.</div>
        </div>
    );
}

export default MiniProfile;
