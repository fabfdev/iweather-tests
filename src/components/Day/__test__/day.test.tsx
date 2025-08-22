import { render, screen } from "@testing-library/react-native";
import { Day } from "@components/Day";

import clearDay from "@assets/clear_day.svg";

describe("Component: Day", () => {
  it("should render day", () => {
    render(
      <Day
        data={{
          day: "22/08",
          min: "30˚C",
          max: "30˚C",
          icon: clearDay,
          weather: "Céu limpo",
        }}
      />
    );

    expect(screen.getByText("22/08")).toBeTruthy();
  });
});
