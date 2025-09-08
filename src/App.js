import Logo from "./components/Logo";
import Weather from "./components/Weather";
import Loader from "./components/Loader";
import InputLocation from "./components/InputLocation";
import { useFetchWeather } from "./custom-hooks/useFetchWeather";
import { useLocalStorage } from "./custom-hooks/useLocalStorage";

export default function App() {
  const [location, setLocation] = useLocalStorage("location");
  const { weather, isLoading, countryDetails } = useFetchWeather(location);

  function handleChangeLocation(e) {
    setLocation(e.target.value);
  }

  return (
    <div className="app">
      <Logo />
      <InputLocation
        location={location}
        onChangeLocation={handleChangeLocation}
      />
      {isLoading && <Loader />}
      {!isLoading && weather?.weathercode && (
        <Weather weather={weather} countryDetails={countryDetails} />
      )}
    </div>
  );
}
