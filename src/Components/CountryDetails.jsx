import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CountryDetail = () => {
  const { countryCode } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    const fetchCountryDetail = async () => {
      try {
        const res = await axios.get(
          `https://restcountries.com/v3.1/alpha/${countryCode}`
        );
        setCountry(res.data[0]);
      } catch (error) {
        console.error("Error fetching country details:", error);
      }
    };

    fetchCountryDetail();
  }, [countryCode]);

  if (!country) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>{country.name.common}</h1>
      <img src={country.flags.png} alt={`${country.name.common} flag`} />
      <p>
        <strong>Capital:</strong> {country.capital ? country.capital : "N/A"}
      </p>
      <p>
        <strong>Region:</strong> {country.region}
      </p>
      <p>
        <strong>Population:</strong> {country.population.toLocaleString()}
      </p>
    </div>
  );
};

export default CountryDetail;
