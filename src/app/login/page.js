"use client";

import { useState } from "react";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loginUser = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (username.trim() === "" || password.trim() === "") {
            setError("Niste uneli username ili password");
            return;
        }

        try {
            const response = await fetch("/api/auth_user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Greška pri logovanju");
                return;
            }

            localStorage.setItem("token", data.token);
            setSuccess("Uspešno ste ulogovani!");
            setUsername("");
            setPassword("");

        } catch (err) {
            setError("Greška sa serverom: " + err.message);
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={loginUser}>
                <input
                    type="text"
                    placeholder="Unesite vas username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Unesite vas password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit">Login</button>
            </form>
            {error && <p>{error}</p>}
            {success && <p>{success}</p>}
        </div>
    );
}