import { act, renderHook } from "@testing-library/react";
import { UserProvider, useUser } from "./UserContext";

test("allows an empty user and updates within UserProvider", () => {
  const { result } = renderHook(() => useUser(), { wrapper: UserProvider });

  expect(result.current[0]).toBeNull();

  const user = { id: 1, name: "Test User" };
  act(() => result.current[1](user));
  expect(result.current[0]).toEqual(user);

  act(() => result.current[1](undefined));
  expect(result.current[0]).toBeUndefined();
});

test("reports a missing UserProvider", () => {
  expect(() => renderHook(() => useUser())).toThrow(
    "The UserProvider is missing"
  );
});
