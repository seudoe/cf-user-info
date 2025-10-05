import { useLocation, Link } from "react-router";
import './Navbar.css';

export function Navbar() {
    const location = useLocation();
    const path = location.pathname;

    return (
        <div className="navbar">
            <div className="left">
                <Link to='/'>
                    <div className="user-info-tab"
                        style={{
                            backgroundColor: path === '/' ? 'white' : 'transparent',
                            borderBottomLeftRadius: path === '/' ? '0' : '10px',
                            borderBottomRightRadius: path === '/' ? '0' : '10px'
                        }}
                    >User Info</div>
                </Link>
                <Link to='/contests'>
                    <div className="contest-info-tab"
                        style={{
                            backgroundColor: path === '/contests' ? 'white' : 'transparent',
                            borderBottomLeftRadius: path === '/contests' ? '0' : '10px',
                            borderBottomRightRadius: path === '/contests' ? '0' : '10px'
                        }}
                    >Contests</div>
                </Link>
                <Link to='/problems'>
                    <div className="problem-tab"
                        style={{
                            backgroundColor: path === '/problems' ? 'white' : 'transparent',
                            borderBottomLeftRadius: path === '/problems' ? '0' : '10px',
                            borderBottomRightRadius: path === '/problems' ? '0' : '10px'
                        }}
                    >Problems</div>
                </Link>
            </div>
            <div className="right">
                <Link to = '/compare'>
                <div className="compare-tab"
                    style={{
                        backgroundColor: path === '/compare' ? 'white' : 'transparent',
                        borderBottomLeftRadius: path === '/compare' ? '0' : '10px',
                        borderBottomRightRadius: path === '/compare' ? '0' : '10px'
                    }}
                >Compare</div>
                </Link>
                <Link to = '/chart'>
                <div className="chart-tab"
                    style={{
                        backgroundColor: path === '/chart' ? 'white' : 'transparent',
                        borderBottomLeftRadius: path === '/chart' ? '0' : '10px',
                        borderBottomRightRadius: path === '/chart' ? '0' : '10px'
                    }}
                >Chart</div>
                </Link>
                <Link to = '/search-problems'>
                <div className="search-problems-tab"
                    style={{
                        backgroundColor: path === '/search-problems' ? 'white' : 'transparent',
                        borderBottomLeftRadius: path === '/search-problems' ? '0' : '10px',
                        borderBottomRightRadius: path === '/search-problems' ? '0' : '10px',
                        boxShadow: path === '/search-problems' ? '2px 0px 0px rgba(0,0,0,0.5)' : 'none'
                    }}
                >Search Problems</div>
                </Link>
            </div>
        </div>
    );
}
