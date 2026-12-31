import { io } from "socket.io-client";
import { refreshSession } from "./api";
import { useAuth } from "../stores/auth";

const SOCKET_URL = new URL(import.meta.env.VITE_API_URL).origin;

export function createSocket() {
  const socket = io(SOCKET_URL, {
    autoConnect: false,
    auth: (cb) => cb({ token: useAuth.getState().accessToken }),
  });
  let closed = false;
  let retried = false;
  const renew = () =>
    refreshSession()
      .then(() => !closed && socket.connect())
      .catch(() => {});

  socket.on("connect", () => (retried = false));
  socket.on("connect_error", (err) => {
    if (err.message === "unauthorized" && !retried) {
      retried = true;
      renew();
    }
  });
  socket.on(
    "disconnect",
    (reason) => reason === "io server disconnect" && renew(),
  );

  return {
    socket,
    close: () => {
      closed = true;
      socket.disconnect();
    },
  };
}
