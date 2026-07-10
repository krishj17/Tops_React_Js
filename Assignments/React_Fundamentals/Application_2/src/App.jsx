import CartItem from "./Components/Session_4/CartItem";
import LikeButton from "./Components/Session_4/LikeButton";
import LoginForm from "./Components/Session_5/LoginForm";
import MiniProfile from "./Components/Session_2/MiniProfile";
import PlaylistAdder from "./Components/Session_5/PlaylistAdder";
import ProductCard from "./Components/Session_3/ProductCard";
import SearchBar from "./Components/Session_5/SearchBar";
import SongVote from "./Components/Session_4/SongVote";
import UserGreeting from "./Components/Session_2/UserGreeting";
import UserProfile from "./Components/Session_3/UserProfile";
import Ratings from "./Components/Session_4/Ratings";
import image from "./assets/image.png";
import Playlist from "./Components/Session_6/Playlist";
import OrderStatus from "./Components/Session_6/OrderStatus";
import FollowerList from "./Components/Session_6/FollowerList";
import CartSummary from "./Components/Session_6/CartSummary";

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
            <div className="border-2 border-blue-700 p-2 m-2">
                <h2>Search Products</h2>
                <SearchBar />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <LoginForm />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <PlaylistAdder />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <Playlist songs={[{title:"hello", artist:"adele"}, {title:"all must choose", artist:"ramin djawadi"}]} />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <OrderStatus isDelivered={false} />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <FollowerList />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <CartSummary items={[{name:"brush", price:200}, {name:"paste", price:100}]} />
            </div>
        </div>
    );
}

export default App;
