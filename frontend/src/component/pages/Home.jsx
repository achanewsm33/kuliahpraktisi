import { Link, useLocation } from "react-router-dom";

export default function Home() {
    const location = useLocation();
    return (
        <div className="content-center">
            <div>
                
                <h1>Welcome Red Team</h1>
                <p>This is the home page for the Red Team.</p>
                <div className="space-x-4">
                    <Link to="/register" state={{ background: location }}>
                        <button className="btn-primary">Register Now</button>
                    </Link>
                    <Link to="/login">
                        <button className="btn-secondary">Login</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}