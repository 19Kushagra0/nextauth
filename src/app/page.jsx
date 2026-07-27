"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function page() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    console.log(username);
    console.log(password);

    setUsername("");
    setPassword("");

    const response = await fetch("api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      alert("Please provide username and password");

      return;
    }

    const data = await response.json();
    console.log(data);
  };

  const handleLogout = async () => {
    const response = await fetch("api/logout", {
      method: "POST",
    });
    router.push("/");

    const confirmation = await response.json();
    console.log(confirmation);
  };
  return (
    <div className="loginPage flex flex-col items-right gap-4 p-4">
      <label htmlFor="">Login</label>
      <label className="gap-2 flex">
        <input
          className="bg-violet-500"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <span>Username</span>
      </label>
      <label className="gap-2 flex">
        <input
          className="bg-violet-500"
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <span>Password</span>
      </label>
      <button onClick={handleLogin} className="loginButton">
        Login
      </button>
      <button onClick={handleLogout} className="loginButton">
        Logout
      </button>
    </div>
  );
}
