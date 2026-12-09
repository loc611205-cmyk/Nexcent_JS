"use client";

import { useActionState } from "react";
import { loginAction } from "../../app/login/actions";
import "./backendintegration.css";

const initialState = { error: "", userName: "" };

export default function BackendIntegration() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <section
      className="backend-integration backend-integration--login-only"
      aria-labelledby="login-title"
    >
      <div className="backend-integration__content">
        <div className="backend-integration__login">
          <h3 id="login-title">Login</h3>
          <form action={formAction}>
            <label htmlFor="login-email">Email</label>
            <input
              autoComplete="email"
              id="login-email"
              name="email"
              required
              type="email"
            />

            <label htmlFor="login-password">Password</label>
            <input
              autoComplete="current-password"
              id="login-password"
              name="password"
              required
              type="password"
            />

            <button disabled={isPending} type="submit">
              {isPending ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {state.error && (
            <p className="backend-integration__error" role="alert">
              {state.error}
            </p>
          )}
          {state.userName && (
            <p className="backend-integration__success" role="status">
              Signed in successfully as {state.userName}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
