import './Header.css'
import { Navbar } from './NavBar'

export function Header(){
    return (
        <>
        <Navbar />
        <div className="header">
            <h1>CodeStars Task - CF API</h1>
        </div>
        </>
    )
}