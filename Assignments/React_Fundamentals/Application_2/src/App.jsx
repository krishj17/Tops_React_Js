import CartItem from "./Components/CartItem";
import LikeButton from "./Components/LikeButton";
import MiniProfile from "./Components/MiniProfile";
import ProductCard from "./Components/ProductCard";
import SongVote from "./Components/SongVote";
import UserGreeting from "./Components/UserGreeting";
import UserProfile from "./Components/UserProfile";
import CounterApp from "./Components/counterApp";
import Ratings from "./Components/ratings";
import image from "./assets/image.png";

function App() {
    return (
        <div className="m-2 bg-amber-100">
            <h1>Welcome to React JSX</h1>
            <div className="border-2 border-blue-700 p-2 m-2">
                <UserGreeting username="Krish" />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <MiniProfile />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <ProductCard productName="Tooth Brush" productPrice="500" />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <UserProfile username="Krish" followers="120" profilePic={image} />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <CounterApp />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <LikeButton />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <CartItem />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <SongVote />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <Ratings />
            </div>
        </div>
    );
}

export default App;
