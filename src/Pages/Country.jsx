import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Api =
  "https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags,cca3";

const Country = () => {
  const [countries, setCountries] = useState([]);
  const [allCountries, setAllCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [select, setSelect] = useState("");

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await axios.get(Api);
        setCountries(res.data);
        setAllCountries(res.data);
      } catch (error) {
        console.error("Error fetching countries data:", error);
      }
    };

    fetchCountries();
  }, []);

  const handleInput = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setSearch(e.target.value);

    if (searchTerm === "") {
      setCountries(allCountries);
    } else {
      const filteredCountries = allCountries.filter((country) =>
        country.name.common.toLowerCase().includes(searchTerm)
      );
      setCountries(filteredCountries);
    }
  };

  const filterProduct = (selectProduct) => {
    setSelect(selectProduct);

    if (selectProduct === "All") {
      setCountries(allCountries);
    } else {
      const filteredData = allCountries.filter(
        (country) => country.region === selectProduct
      );
      setCountries(filteredData);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center  md:flex-row flex-col gap-8 m-8">
        <input
          type="search"
          placeholder="Search Countries"
          value={search}
          onChange={handleInput}
          className="p-2 w-64 border mt-4 border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex mt-4 space-x-4">
          <button
            onClick={() => filterProduct("All")}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            All
          </button>
          <button
            onClick={() => filterProduct("Asia")}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Asia
          </button>
          <button
            onClick={() => filterProduct("Americas")}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Americas
          </button>
          <button
            onClick={() => filterProduct("Africa")}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Africa
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 mt-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {countries.length > 0 ? (
          countries.map((data) => (
            <Link
              to={`/country/${data.cca3}`}
              key={data.cca3}
              className="bg-white p-5 rounded-lg shadow-lg transition-transform transform hover:scale-105"
            >
              <div>
                <img
                  src={data.flags.png}
                  alt={`${data.name.common} flag`}
                  className="w-20 mx-auto mb-4 rounded"
                />
                <h2 className="text-xl font-bold text-center mb-2">
                  {data.name.common}
                </h2>
              </div>
              <p className="text-center text-sm text-gray-600">
                <strong>Capital:</strong> {data.capital ? data.capital : "N/A"}
              </p>
              <p className="text-center text-sm text-gray-600">
                <strong>Region:</strong> {data.region}
              </p>
              <p className="text-center text-sm text-gray-600">
                <strong>Population:</strong> {data.population.toLocaleString()}
              </p>
            </Link>
          ))
        ) : (
          <p>No countries found matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default Country;
