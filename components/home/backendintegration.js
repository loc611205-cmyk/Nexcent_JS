"use client";

import { useState } from "react";
import api from "../../lib/api";
import "./backendintegration.css";

function getErrorMessage(error, fallback) {
  if (!error?.isAxiosError) {
    return error instanceof Error ? error.message : fallback;
  }

  const status = error?.response?.status;

  if (status === 401) {
    return "Invalid email or password.";
  }

  if (status === 422) {
    const errors = error.response.data?.errors;
    if (errors && typeof errors === "object") {
      return Object.values(errors).flat().join(" ");
    }
    return error.response.data?.message || "Please check the submitted information.";
  }

  if (!error?.response) {
    return "Cannot connect to Laravel. Check that the backend is running.";
  }

  return error.response.data?.message || fallback;
}

export default function BackendIntegration() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [signedInUser, setSignedInUser] = useState(null);

  async function handleLogin(event) {
    event.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    setSignedInUser(null);

    try {
      const { data } = await api.post("/api/login", { email, password });
      if (!data?.access_token) {
        throw new Error("Laravel did not return an access token.");
      }

      const meResponse = await api.get("/api/me", {
        headers: {
          Authorization: `Bearer ${data.access_token}`,
        },
      });

      if (!meResponse.data?.user) {
        throw new Error("Laravel did not return the authenticated user.");
      }
      setSignedInUser(meResponse.data.user);
    } catch (error) {
      setLoginError(
        getErrorMessage(error, error.message || "Unable to sign in."),
      );
    } finally {
      setLoginLoading(false);
    }
  }

  return (
    <section
      className="backend-integration backend-integration--login-only"
      aria-labelledby="login-title"
    >
      <div className="backend-integration__content">
        <div className="backend-integration__login">
          <h3 id="login-title">Login</h3>
          <form onSubmit={handleLogin}>
            <label htmlFor="login-email">Email</label>
            <input
              autoComplete="email"
              id="login-email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />

            <label htmlFor="login-password">Password</label>
            <input
              autoComplete="current-password"
              id="login-password"
              name="password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />

            <button disabled={loginLoading} type="submit">
              {loginLoading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {loginError && (
            <p className="backend-integration__error" role="alert">
              {loginError}
            </p>
          )}
          {signedInUser && (
            <p className="backend-integration__success" role="status">
              Signed in successfully as {signedInUser.name}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
