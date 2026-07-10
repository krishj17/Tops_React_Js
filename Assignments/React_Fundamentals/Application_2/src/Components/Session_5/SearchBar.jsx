import { useState } from "react";

function SearchBar() {
    const [searchVal, setSearchVal] = useState("")
    return (
        <div>
            <input type="text" placeholder="Search..." onKeyUp={(e)=> setSearchVal(e.target.value)} />
            <div>{searchVal}</div>
        </div>
    );
}

export default SearchBar;
