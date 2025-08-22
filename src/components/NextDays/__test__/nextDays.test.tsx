import { render, screen } from "@testing-library/react-native";
import { NextDays } from "@components/NextDays";

import clearDay from "@assets/clear_day.svg";

describe("Component: NextDays", () => {
  it("should render NextDays", () => {
    render(
      <NextDays
        data={[
          {
            day: "22/08",
            min: "30˚C",
            max: "30˚C",
            icon: clearDay,
            weather: "Céu limpo",
          },
          {
            day: "23/08",
            min: "30˚C",
            max: "30˚C",
            icon: clearDay,
            weather: "Nublado",
          },
          {
            day: "24/08",
            min: "30˚C",
            max: "30˚C",
            icon: clearDay,
            weather: "Céu limpo",
          },
          {
            day: "25/08",
            min: "30˚C",
            max: "30˚C",
            icon: clearDay,
            weather: "Nublado",
          },
          {
            day: "26/08",
            min: "30˚C",
            max: "30˚C",
            icon: clearDay,
            weather: "Chuva fraca",
          },
        ]}
      />
    );

    expect(screen.getByText("24/08")).toBeTruthy();
  });
});
