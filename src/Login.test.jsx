import { render, fireEvent, screen } from "@testing-library/react";
import Login from "./Login";
import * as api from "./api";
import { AuthProvider } from "./AuthContext";

jest.mock("./api");

test("login calls API", async () => {
  api.login.mockResolvedValue({ data: { token: "123" } });

  render(
    <AuthProvider>
      <Login />
    </AuthProvider>
  );

  fireEvent.change(screen.getByPlaceholderText("Username"), {
    target: { value: "test" }
  });
  fireEvent.change(screen.getByPlaceholderText("Password"), {
    target: { value: "123" }
  });

  fireEvent.click(screen.getByText("Login"));

  expect(api.login).toHaveBeenCalledWith("test", "123");
});
