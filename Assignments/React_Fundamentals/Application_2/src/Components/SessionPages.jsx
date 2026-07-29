import UserGreeting from "../Components/Session_2/UserGreeting";
import MiniProfile from "../Components/Session_2/MiniProfile";
import CartItem from "../Components/Session_4/CartItem";
import LikeButton from "../Components/Session_4/LikeButton";
import LoginForm from "../Components/Session_5/LoginForm";
import PlaylistAdder from "../Components/Session_5/PlaylistAdder";
import ProductCard from "../Components/Session_3/ProductCard";
import SearchBar from "../Components/Session_5/SearchBar";
import SongVote from "../Components/Session_4/SongVote";
import UserProfile from "../Components/Session_3/UserProfile";
import Ratings from "../Components/Session_4/Ratings";
import image from "../assets/image.png";
import Playlist from "../Components/Session_6/Playlist";
import OrderStatus from "../Components/Session_6/OrderStatus";
import FollowerList from "../Components/Session_6/FollowerList";
import CartSummary from "../Components/Session_6/CartSummary";
import TrendingSongs from "../Components/Session_7/TrendingSongs";
import TrendingSongs2 from "../Components/Session_12/TrendingSongs";
import IPLScoreFetcher from "../Components/Session_7/IPLScoreFetcher";
import MovieSuggestions from "../Components/Session_7/MovieSuggestions";
import LoadDataOnClick from "../Components/Session_7/LoadDataOnClick";
import SearchBar2 from "../Components/Session_8/SearchBar";
import LoginForm2 from "../Components/Session_8/LoginForm";
import AddToPlaylist from "../Components/Session_8/AddToPlaylist";
import RefactoredForm from "../Components/Session_8/RefactoredForm";
import { Outlet } from "react-router-dom";
import Navbar from "./Session_9/Navbar";
import Navbar2 from "./Session_10/Navbar2";
import { ThemeContext } from "./Session_10/ThemeContext";
import { useState } from "react";
import { NotificationContext } from "./Session_10/UserContext";
import { NotificationDemo } from "./Session_10/NotificationDemo";
import FetchMovies from "./Session_11/FetchMovies";
import AddPlaylist from "./Session_11/AddPlaylist";
import SearchData from "./Session_11/SearchData";
import PostComment from "./Session_11/PostComment";
import IPLScores from "./Session_12/IPLScores";

export function Session2Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 2</h1>
            <UserGreeting username="Krish" />
            <MiniProfile />
        </div>
    )
}

export function Session3Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 3</h1>
            <ProductCard productName="Tooth Brush" productPrice="500" />
            <UserProfile username="Krish" followers="120" profilePic={image} />
        </div>
    )
}

export function Session4Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 4</h1>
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
    )
}

export function Session5Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 5</h1>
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
        </div>
    )
}

export function Session6Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 6</h1>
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
    )
}

export function Session7Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 7</h1>
            <div className="border-2 border-blue-700 p-2 m-2">
                <TrendingSongs />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <IPLScoreFetcher />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <MovieSuggestions />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <LoadDataOnClick />
            </div>
        </div>
    )
}

export function Session8Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 8</h1>
            <div className="border-2 border-blue-700 p-2 m-2">
                <SearchBar2 />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <LoginForm2 />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <AddToPlaylist />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <RefactoredForm />
            </div>
        </div>
    )
}

export function Session9Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 9</h1>
            <Navbar />
            <Outlet />
        </div>
    )
}

export function Session10Page() {
    const [theme, setTheme] = useState("light");
    const [count, setCount] = useState(3);

    return (
        <div className="m-2" style={{
            backgroundColor: theme == "light" ? "antiquewhite" : "black",
            color: theme == "light" ? "black" : "white"
        }}>
            <h1 className="text-4xl">Session 10</h1>
            
            <ThemeContext.Provider value={{theme, setTheme}}>
                <Navbar2 />
            </ThemeContext.Provider>

            <NotificationContext.Provider value={{ count, setCount }}>
                <NotificationDemo />
            </NotificationContext.Provider>
        </div>
    )
}

export function Session11Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 11</h1>
            <div className="border-2 border-blue-700 p-2 m-2">
                <FetchMovies />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <AddPlaylist />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <SearchData />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <PostComment />
            </div>
        </div>
    )
}

export function Session12Page() {
    return (
        <div className="m-2 bg-amber-100">
            <h1 className="text-4xl">Session 11</h1>
            <div className="border-2 border-blue-700 p-2 m-2">
                <TrendingSongs2 />
            </div>
            <div className="border-2 border-blue-700 p-2 m-2">
                <IPLScores />
            </div>
        </div>
    )
}

