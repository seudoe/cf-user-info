
import { useState } from "react"
import { Header } from "../components/Header"
import axios from "axios"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export function ChartPage(){
    const [user, setUser] = useState([])
    const [inputVal, setInput] = useState('')

    function loadUser(){
        axios.get(`https://codeforces.com/api/user.rating?handle=${inputVal}`)
        .then((response) => {
            console.log(response.data);
            setUser(response.data.result);
        })
    }
    function findByEnter(event){
        if(event.key === 'Enter') loadUser();
    }
    return (
    <>
        <Header />
        <div className="some" style={{textAlign : 'center'}}>
            <input type="text"
                onChange={e=>setInput(e.target.value)}
                value = {inputVal}
                onKeyDown={findByEnter}
            />
        </div>
        <CodeforcesRatingChart />
    </>
    )



    // const ratingData = [
    // { contest: "Contest 1", rating: 1200 },
    // { contest: "Contest 2", rating: 1250 },
    // { contest: "Contest 3", rating: 1330 },
    // { contest: "Contest 4", rating: 1280 },
    // { contest: "Contest 5", rating: 1400 }
    // ];

    function CodeforcesRatingChart() {
        return (
            <LineChart
                width={800}
                height={400}
                data={user.map((c) =>{
                    return {contest : c.contestId, rating: c.newRating}
                })}
                margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
                >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="contest" label={{ value: "Contests", position: "insideBottom", offset: -5 }} />
                <YAxis label={{ value: "Rating", angle: -90, position: "insideLeft" }} />
                <Tooltip />
                {/* <Legend /> */}
                <Line type="monotone" dataKey="rating" stroke="#ff7300" dot={{ r: 4 }} />
            </LineChart>
        );
    }

}