import { render, screen, fireEvent } from "@testing-library/react-native";
import { SelectList } from "@components/SelectList";

describe("Component: SelectList", () => {
  it("should be returning selected city details", () => {
    const data = [
      { id: "1", name: "Campinas", latitude: 123, longitude: 456 },
      { id: "2", name: "Campo Grande", latitude: 789, longitude: 987 },
    ];
    const onPress = jest.fn();
    
    render(<SelectList data={data} onChange={() => {}} onPress={onPress} />);

    const selectedList = screen.getByText(/Campinas/i);
    fireEvent.press(selectedList);

    expect(onPress).toHaveBeenCalledWith(data[0]);
  });

  it("should not be showing options when data props is empty", () => {
    render(<SelectList data={[]} onChange={() => {}} onPress={() => {}} />)

    const options = screen.getByTestId("options");
    expect(options.children).toHaveLength(0);
  })
});
