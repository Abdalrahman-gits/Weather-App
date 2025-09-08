export default function InputLocation({ location, onChangeLocation }) {
  return (
    <input
      type="text"
      placeholder="search from location"
      value={location}
      onChange={onChangeLocation}
    />
  );
}
