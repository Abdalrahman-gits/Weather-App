import Day from "./Day";

export default function Weather({ weather, countryDetails }) {
  const {
    time: dates,
    temperature_2m_max: max,
    temperature_2m_min: min,
    weathercode: codes,
  } = weather;

  const { countryName, flag, city } = countryDetails;

  return (
    <div>
      <h2>
        {city}, {countryName} {flag}
      </h2>
      <ul className="weather">
        {codes.map((code, i) => (
          <Day
            key={dates[i]}
            code={code}
            date={dates[i]}
            min={min[i]}
            max={max[i]}
            isToday={i===0}
          />
        ))}
      </ul>
    </div>
  );
}
