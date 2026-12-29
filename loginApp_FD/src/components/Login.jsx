import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:8080/api/auth/login",
                {
                    username: username,
                    password: password,
                },
            );

            if (response.data.success) {
                alert("Login Successful!");

                navigate("/dashboard", {
                    state: { username: username },
                });
            }
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Server connection failed!",
            );
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Login Page</h2>

                        <form onSubmit={handleLogin}>
                            <label>Username</label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />

                            <label>Password</label>

                            <input
                                type="password"
                                className="form-control mb-3"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button className="btn btn-primary w-100">
                                Login
                            </button>
                        </form>

                        {message && (
                            <div className="alert alert-danger mt-3">
                                {message}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
