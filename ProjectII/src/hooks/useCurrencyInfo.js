import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    // Example using Frankfurter API
    fetch(`https://api.frankfurter.app/latest?from=${currency}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        return res.json();
      })
      .then((res) => {
        console.log(res); // full response
        setData(res.rates); // rates object contains currency conversions
      })
      .catch((err) => {
        console.error("Failed to fetch currency info:", err);
        setData({});
      });
  }, [currency]);

  return data;
}

export default useCurrencyInfo;