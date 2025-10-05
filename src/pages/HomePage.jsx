import { Header } from "../components/Header"
import { useState, useRef, useEffect } from "react";
import axios from 'axios'

import './HomePage.css'


export function HomePage(){
    const [userName, setUserName] = useState('');
    const inputRef = useRef(null);
    const [user, setUser] = useState({});
    const errorDiv = useRef(null);
    const infoDiv = useRef(null)
    const [i, iUpdater] = useState(0)
    function loadUser(){
        axios.get(`https://codeforces.com/api/user.info?handles=${inputRef.current.value}&checkHistoricHandles=false`)
        .then(response => {
            console.log("Handle in Iput", inputRef.current.value)
            console.log(response.data)
            if (response.data.status === "OK") {
                setUser(response.data.result[0]);
                if (infoDiv.current) infoDiv.current.style.display = 'block';
                if (errorDiv.current) errorDiv.current.style.display = 'none';
                iUpdater(1)
            } else {
                if (infoDiv.current) infoDiv.current.style.display = 'none';
                if (errorDiv.current) errorDiv.current.style.display = 'block';
            }
        })
        .catch(() => {
            if (infoDiv.current) infoDiv.current.style.display = 'none';
            if (errorDiv.current) errorDiv.current.style.display = 'block';
        });
    }
    useEffect(() => {
        infoDiv.current.style .display = 'none' 
        errorDiv.current.style .display = 'block' 
    } ,[])

    function findByEnter(event){
        if(event.key === 'Enter') loadUser();
    }
    function formatDuration(seconds) {
        const days = Math.floor(seconds / 86400);        // 24*3600
        const hours = Math.floor((seconds % 86400) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        if (days > 0) {
            return `${days}d ${hours}h`;
        } else if (hours > 0) {
            return `${hours}h ${minutes}m`;
        } else {
            return `${minutes}m`;
        }
    }
    return (
        <>
        <Header />
        <div className="main">
            <div>
                <div className="input-div" >
                    <label htmlFor="handle-input">Handle: </label>
                    <input 
                        type="text" 
                        onChange={e=>setUserName(e.target.value)} 
                        value={userName} ref={inputRef} 
                        id="handle-input"
                        onKeyDown={findByEnter}
                    />
                    <button className="send-button" onClick={loadUser}>Find User</button>
                </div>
                <div className="error-show" ref = {errorDiv}>
                    {
                        (i===1)?'Error : The Handle might not exist':
                        'Please Enter a Handle to show User info'
                    }
                </div>
                <div className="user-info" ref = {infoDiv}>
                    <div className="stats-div">
                        <p> Handle: <span>{user.handle}</span> </p>
                        <p> Current Rank: <span>{user.rank}</span> </p>
                        <p> Max Rank: <span>{user.maxRank}</span> </p>
                        <p> Current Rating : <span> {user.rating} </span> </p>
                        <p> Max Rating : <span> {user.maxRating} </span> </p>
                        <p> No of Friends: <span> {user.friendOfCount} </span> </p>
                        <p> Contribution : <span> {user.contribution} </span> </p>
                        <p> last online: <span> {formatDuration(-user.lastOnlineTimeSeconds)} ago</span>  </p>
                    </div>
                    <div className="img-div">
                        <img 
                            src={user.avatar} 
                            alt="" 
                            className="user-img"
                        />
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

/**
{
"status": "OK",
"result": [
    {
        "contribution": 0,
        "lastOnlineTimeSeconds": 1759598806,
        "rating": 840,
        "friendOfCount": 1,
        "titlePhoto": "https://userpic.codeforces.org/no-title.jpg",
        "rank": "newbie",
        "handle": "seudoe",
        "maxRating": 840,
        "avatar": "https://userpic.codeforces.org/no-avatar.jpg",
        "registrationTimeSeconds": 1757258817,
        "maxRank": "newbie"
    }
]
}

{
    "contribution": 0,
    "lastOnlineTimeSeconds": 1759598806,
    "rating": 840,
    "friendOfCount": 1,
    "titlePhoto": "https://userpic.codeforces.org/no-title.jpg",
    "rank": "newbie",
    "handle": "seudoe",
    "maxRating": 840,
    "avatar": "https://userpic.codeforces.org/no-avatar.jpg",
    "registrationTimeSeconds": 1757258817,
    "maxRank": "newbie"
}


*/