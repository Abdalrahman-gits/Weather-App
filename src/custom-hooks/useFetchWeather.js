import { useState, useEffect } from "react";

export function useFetchWeather(location) {
  const [weather, setWeather] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [countryDetails, setCountryDetails] = useState({
    countryName: "",
    city: "",
    flag: "",
  });

  useEffect(
    function () {
      let controller = new AbortController();
      async function fetchWeather(params) {
        setIsLoading(true);
        try {
          // 1) Getting location
          const geoRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${location}`,
            { signal: controller.signal }
          );
          const geoData = await geoRes.json();
          if (!geoData.results) throw new Error("Location Not Found");

          const {
            country: displayedName,
            name,
            country_code,
            latitude,
            longitude,
            timezone,
          } = geoData.results[0];

          setCountryDetails((curr) => ({
            ...curr,
            countryName: displayedName,
            city: name,
            flag: country_code,
          }));

          // 2) Getting Weather of the Week
          const weatherRes = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min`,
            { signal: controller.signal }
          );
          const weatherData = await weatherRes.json();
          setWeather(() => weatherData.daily);
        } catch (err) {
          if (err.name === "AbortError") return;
          console.error(err.message);
        } finally {
          setIsLoading(false);
        }
      }

      if (location.length < 2) {
        setWeather((_) => {});
        return;
      }
      fetchWeather();

      return () => controller.abort();
    },
    [location]
  );

  return { weather, isLoading, countryDetails };
}
