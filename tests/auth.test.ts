import { userLogin, userRegister } from "@services/authServices";
import { json } from "stream/consumers";

// --- fetch globális mockja ---
global.fetch = jest.fn();

// Reset a mock minden teszt előtt
beforeEach(() => {
  jest.resetAllMocks();
});

describe("Login", () => {
  it("should return a token when login is successful", async () => {
    const fakeToken = "fake_token";

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ access_token: fakeToken }),
    });

    const result = await userLogin({
      email: "test@example.com",
      password: "correctpassword",
    });

    expect(result).toBe(fakeToken);
    expect(fetch).toHaveBeenCalledWith(
      "/api/auth/authenticate",
      expect.objectContaining({
        method: "POST",
      })
    );
  });

  it("should throw an error when it fails", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      text: async () => "Invalid credentials",
    });

    await expect(
      userLogin({
        email: "wrong@example.com",
        password: "wrongpassword",
      })
    ).rejects.toThrow("Invalid credentials");

    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

describe("Register", () => {
  it("should return an access token on successful register", async () => {
    const fakeToken = "fake_token";

    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ access_token: fakeToken }),
    });

    const result = await userRegister({
      email: "test@correct.com",
      password: "somepassword",
    });

    expect(result).toBe(fakeToken);
    expect(fetch).toHaveBeenCalledWith(
      "/api/auth/register",
      expect.objectContaining({ method: "POST" })
    );
  });

  it("should throw an error when some data is missing", async () => {});
});

describe("Change Password", () => {
  it("should ");
});
