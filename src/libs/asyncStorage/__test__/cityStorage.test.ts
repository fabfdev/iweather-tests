import {
  getStorageCity,
  removeStorageCity,
  saveStorageCity,
} from "@libs/asyncStorage/cityStorage";
import { CityProps } from "@services/getCityByNameService";

const newCity: CityProps = {
  id: "1",
  name: "Rio de Janeiro",
  latitude: 123,
  longitude: 456,
};

describe("Storage: cityStorage", () => {
  it("should be returning null when don't have a stored city", async () => {
    const response = await getStorageCity();
    expect(response).toBeNull();
  });

  it("should be returning stored city", async () => {
    await saveStorageCity(newCity);

    const response = await getStorageCity();
    expect(response).toEqual(newCity);
  });

  it("should remove stored city", async () => {
    await saveStorageCity(newCity);

    await removeStorageCity();

    const response = await getStorageCity();
    expect(response).toBeNull();
  });
});
