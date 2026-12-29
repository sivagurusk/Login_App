

import { useLocation, useNavigate } from "react-router-dom";

function Dashboard() {
    const location = useLocation();

    const navigate = useNavigate();

    const username = location.state?.username || "User";

    return (
        <div className="container mt-5">
            <div className="card shadow p-5 text-center">
                <h1 className="text-success">Welcome to Dashboard!</h1>

                <h3>Hello, {username}</h3>

                <p>Login Successfully Completed.</p>

                <button
                    className="btn btn-danger"
                    onClick={() => navigate("/")}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Dashboard;
