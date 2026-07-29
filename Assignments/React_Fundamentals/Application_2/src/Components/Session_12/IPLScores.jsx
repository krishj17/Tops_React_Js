import { useEffect, useState } from "react";

function IPLScores() {
    const [data, setData] = useState([]);
  
    useEffect(()=>{
        fetch("https://dummyjson.com/users")
        .then((response)=> response.json())
        .then((data)=>{
            setData(data.users);
        })
        .catch((error)=>{
            console.log(error)
            setData([{age: "Error Fetching data"}]);
        })
    }, [])

    return (
        <div>
            <h1 className="text-xl">Scores</h1>
            <div>
                <ul>
                    {  
                        data.slice(0,3).map((item, idx) => (
                            <li key={idx}><span>{item.age}</span></li>
                        ))
                    }       
                </ul>
            </div>
        </div>
    )
}

export default IPLScores