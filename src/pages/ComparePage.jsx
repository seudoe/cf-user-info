import { useRef, useState } from "react";
import { Header } from "../components/Header";
import axios from "axios";
import './ComparePage.css'


export function ComparePage(){
    const [user1, setUser1] = useState({});
    const [user2, setUser2] = useState({})

    const [input1, setInput1] = useState('')
    const [input2, setInput2] = useState('')

    const inputRef1 = useRef(null)
    const inputRef2 = useRef(null)

    function loadUsers(){
        axios.get(`https://codeforces.com/api/user.info?handles=${inputRef1.current.value};${inputRef2.current.value}&checkHistoricHandles=false`)
        .then((response) => {
            setUser1(response.data.result[0])
            setUser2(response.data.result[1])
        })
    }
    function findByEnter(event){
        if(event.key === 'Enter') loadUsers();
    }
    return (
        <>
            <Header />
            <div className="main">
                <div className="stats">
                    <table>
                        <thead>
                        <tr><td>
                            <button onClick={loadUsers}>Compare</button>
                        </td>
                        <td>
                            <label htmlFor="handle-inp1"></label>
                            <input 
                                type="text"  
                                onChange={e=>setInput1(e.target.value)}
                                value={input1}
                                ref={inputRef1}
                                onKeyDown={findByEnter}
                                id="handle-inp1"
                            />
                        </td>
                        <td>
                            <label htmlFor="handle-inp2"></label>
                            <input 
                                type="text"  
                                onChange={e=>setInput2(e.target.value)}
                                value={input2}
                                ref={inputRef2}
                                onKeyDown={findByEnter}
                                id="handle-inp2"
                            />
                        </td>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>Handle</td>
                            <td>{user1.handle}</td>
                            <td>{user2.handle}</td>
                        </tr>
                        <tr>
                            <td>Current Rank</td>
                            <td>{user1.rank}</td>
                            <td>{user2.rank}</td>
                        </tr>
                        <tr>
                            <td>Max Rank</td>
                            <td>{user1.maxRank}</td>
                            <td>{user2.maxRank}</td>
                        </tr>
                        <tr>
                            <td>Current Rating</td>
                            <td>{user1.rating}</td>
                            <td>{user2.rating}</td>
                        </tr>
                        <tr>
                            <td>Max Rating</td>
                            <td>{user1.maxRating}</td>
                            <td>{user2.maxRating}</td>
                        </tr>
                        <tr>
                            <td>No. of Friends</td>
                            <td>{user1.friendOfCount}</td>
                            <td>{user2.friendOfCount}</td>
                        </tr>
                        <tr>
                            <td>Contribution</td>
                            <td>{user1.contribution}</td>
                            <td>{user2.contribution}</td>
                        </tr>
                        <tr>
                            <td>Profile-Picture</td>
                            <td>{user1.avatar}</td>
                            <td>{user2.avatar}</td>
                        </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}