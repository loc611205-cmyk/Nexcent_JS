"use server";

import { cookies } from "next/headers";
import api from "../../lib/api";

function getErrorMessage(error) {
  if (!error?.isAxiosError) {
    return error instanceof Error ? error.message : "Unable to sign in.";
  }

  const status = error.response?.status;

  if (status === 401) {
    return "Invalid email or password.";
  }

  if (status === 422) {
    const errors = error.response.data?.errors;
    if (errors && typeof errors === "object") {
      const messages = Object.values(errors)
        .flat()
        .filter((message) => typeof message === "string");
      if (messages.length > 0) return messages.join(" ");
    }
    const message = error.response.data?.message;
    return typeof message === "string"
      ? message
      : "Please check the submitted information.";
  }

  if (!error.response) {
    return "Cannot connect to Laravel. Check that the backend is running.";
  }

  const message = error.response.data?.message;
  return typeof message === "string" ? message : "Unable to sign in.";
}

export async function loginAction(_previousState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return { error: "Email and password are required.", userName: "" };
  }

  try {
    const { data } = await api.post("/api/login", {
      email: email.trim(),
      password,
    });

    if (typeof data?.access_token !== "string" || !data.access_token) {
      throw new Error("Laravel did not return an access token.");
    }

    const meResponse = await api.get("/api/me", {
      headers: {
        Authorization: `Bearer ${data.access_token}`,
      },
    });

    const user = meResponse.data?.user;
    if (!user || typeof user.name !== "string") {
      throw new Error("Laravel did not return the authenticated user.");
    }

    const cookieStore = await cookies();
    cookieStore.set("laravel_access_token", data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return { error: "", userName: user.name };
  } catch (error) {
    return { error: getErrorMessage(error), userName: "" };
  }
}
