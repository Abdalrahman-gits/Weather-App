import formatDay from "../helpers/formatDay";
import getWeatherIcon from "../helpers/getWeatherIcon";

export default function Day({ code, date, min, max, isToday }) {
  return (
    <li className="day">
      <span>{getWeatherIcon(code)}</span>
      <p>{isToday ? "Today" : formatDay(date)}</p>
      <p>
        {min}&deg; - <strong>{max}&deg;</strong>
      </p>
    </li>
  );
}
