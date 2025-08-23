import { act, renderHook, waitFor } from "@testing-library/react-native";
import { useCity } from "@hooks/useCity";
import { CityProvider } from "@contexts/CityContext";

describe("Context: CityContext", () => {
  it("should change selected city", async () => {
    const { result } = renderHook(() => useCity(), { wrapper: CityProvider });

    await waitFor(() =>
      act(() =>
        result.current.handleChanceCity({
          id: "1",
          name: "Rio de Janeiro",
          latitude: 123,
          longitude: 456,
        })
      )
    );

    expect(result.current.city?.name).toBe("Rio de Janeiro")
  });
});
