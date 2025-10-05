import { Header } from "../components/Header"
import { useEffect, useState } from "react";
import axios from "axios";
import './ProblemsPage.css'

export function Problems(){
    const [ problems , setProblems ] = useState([]);
    function loadProblems(){
        axios.get('https://codeforces.com/api/problemset.problems')
        .then((response) => {
            console.log('data', response.data);
            setProblems(response.data.result.problems);
        })
        .catch((e) => {
            console.log(e);
        })
    }
    useEffect(() => {
        loadProblems();
    }, [])

    return (
        <>
            <Header />
            <div className="problems-div" >

                <table>
                    <thead>
                    <tr>
                        <th>Contest Id</th>
                        <th>Name</th>
                        <th>Index</th>
                        <th>Points</th>
                        <th>Rating</th>
                        <th>Tags</th>
                    </tr>
                    </thead>
                    <tbody>
                    {problems.map((problem) => {
                        return (
                            <tr key={problem.contestId + problem.index}>
                                <td>{problem.contestId}</td>
                                <td>{problem.name}</td>
                                <td>{problem.index}</td>
                                <td>{problem.points}</td>
                                <td>{problem.rating}</td>
                                <td>{problem.tags.map((tag,j) => {
                                    return (
                                    <span key={j}>
                                        {j + 1}. {tag}
                                        <br />
                                    </span>
                                    )
                                })}</td>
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
// https://codeforces.com/api/problemset.problems?tags=implementation