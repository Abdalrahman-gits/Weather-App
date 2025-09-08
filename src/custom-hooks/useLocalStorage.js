import { useEffect, useState } from "react";

export function useLocalStorage(name) {
  const [value, setValue] = useState(() => {
    return localStorage.getItem(name) || "";
  });

  useEffect(
    function () {
      localStorage.setItem(name, value);
    },
    [value, name]
  );

  return [value, setValue];
}
