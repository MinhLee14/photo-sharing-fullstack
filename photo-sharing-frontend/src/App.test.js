import { render, screen } from "@testing-library/react";
import App from "./App";
import { getDefaultServerBaseUrl } from "./lib/fetchModelData";

test("uses the StackBlitz backend preview URL in WebContainers", () => {
  expect(
    getDefaultServerBaseUrl(
      "project-3000--session.local-credentialless.webcontainer.io",
      "https:",
    ),
  ).toBe(
    "https://project-8081--session.local-credentialless.webcontainer.io",
  );
});

test("loads users from the API", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: () =>
      Promise.resolve([
        {
          _id: "user-1",
          first_name: "Test",
          last_name: "User",
          location: "Test location",
        },
      ]),
  });
  window.history.pushState({}, "", "/users");

  render(<App />);

  expect(await screen.findAllByText("Test User")).toHaveLength(2);
  expect(global.fetch).toHaveBeenCalledWith("http://localhost:8081/user/list");
});

test("shows the commenter name returned by the API", async () => {
  const user = {
    _id: "user-1",
    first_name: "Ellen",
    last_name: "Ripley",
    location: "Nostromo",
  };
  global.fetch = jest.fn((url) => {
    const data = url.endsWith("/photosOfUser/user-1")
      ? [
          {
            _id: "photo-1",
            file_name: "test.jpg",
            date_time: "2020-01-01T00:00:00.000Z",
            comments: [
              {
                _id: "comment-1",
                comment: "Nice photo",
                date_time: "2020-01-02T00:00:00.000Z",
                user,
              },
            ],
          },
        ]
      : url.endsWith("/user/list")
        ? [user]
        : user;

    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve(data),
    });
  });
  window.history.pushState({}, "", "/photos/user-1");

  render(<App />);

  expect(
    await screen.findByRole("link", { name: "Ellen Ripley" }),
  ).toBeInTheDocument();
});
