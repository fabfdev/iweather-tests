import { api } from "@services/api";
import { mockWeatherAPIResponse } from "@__tests__/mocks/api/mockWeatherAPIResponse";
import { getWeatherByCityService } from "@services/getWeatherByCityService";

describe("Service: getWeatherByCityService", () => {
  it("should be returning weather formatted api data", async () => {
    jest.spyOn(api, "get").mockResolvedValue({ data: mockWeatherAPIResponse });

    const response = await getWeatherByCityService({ latitude: 123, longitude: 456 });
    expect(response).toHaveProperty("today")
  });
});
