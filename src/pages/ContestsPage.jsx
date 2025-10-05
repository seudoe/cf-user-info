import axios from "axios";
import { useEffect, useState } from "react"
import { Header } from "../components/Header";

import './ContestsPage.css'

export function ContestsPage() {
    // const [ gymContests, setGymContests ] = useState({});
    const [ contests , setContests ] = useState([]);
    function loadContests(){
        axios.get('https://codeforces.com/api/contest.list?gym=false')
        .then((response) => {
            console.log('data', response.data.result[0]);
            setContests(response.data.result);
        })
        .catch((e) => {
            console.log(e);
        })
    }
    useEffect(() => {
        // console.log('contests: ', contests);
        // console.log('gym-contests: ', gymContests);
        // setContests({})
        // setGymContests({})
        loadContests();
    }, [])

    function status(c){
        let ans = '';
        if (c.relativeTimeSeconds < 0) {
            // console.log("Upcoming");
            // console.log("Starts in", -c.relativeTimeSeconds, "seconds");
            ans = `Upcoming.... Starts in ${formatDuration(-c.relativeTimeSeconds)} seconds`
        } else if (c.relativeTimeSeconds < c.durationSeconds) {
            // console.log("Running");
            // console.log("Elapsed", c.relativeTimeSeconds, "seconds");
            ans = `Running... Elapsed ${formatDuration(c.relativeTimeSeconds)} seconds`
        } else {
            ans = "Finished"
            // console.log("Finished");
        }
        return ans;
    }
    function duration (t){
        const hours = Math.floor(t / 3600);
        const minutes = Math.floor((t % 3600) / 60);
        // console.log(`${hours}h ${minutes}m`);
        return `${hours}h ${minutes}m`;
    }
    function startTime(t){
        const start = new Date(t * 1000);
        // console.log(start.toString()); // Local time
        // console.log(start.toUTCString()); // UTC
        return start.toString()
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
            <div className="contests-div" >

                <table>
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Start</th>
                        <th>Length</th>
                        <th>Status</th>
                    </tr>
                    </thead>
                    <tbody>
                    {contests.map((contest) => {
                        return (
                            <tr key={contest.id}>
                                <td>{contest.name}</td>
                                <td>{startTime(contest.startTimeSeconds)} </td>
                                <td>{duration(contest.durationSeconds)} </td>
                                <td>{status(contest)} </td>
                                {/* <td>{contest.durationSeconds} </td> */}
                            </tr>
                        )
                    })}
                    </tbody>
                </table>
            </div>
            <div className="contests-div">

            </div>
        </>
    )
}