import { useState, useEffect } from "react";

const Country = () => {
  const [countries, setCountries] = useState([]); // Stores all countries
  const [states, setStates] = useState([]); // Stores states based on selected country
  const [cities, setCities] = useState([]); // Stores cities based on selected state
  const [selectedCountry, setSelectedCountry] = useState(null); // Tracks selected country
  const [selectedState, setSelectedState] = useState(null); // Tracks selected state
  const [token, setToken] = useState("");
  

  const fetchToken = async () => {
    const headers = new Headers();
    headers.append("Accept", "application/json");
    headers.append(
      "api-token",
      "ipWjOgVKqAJKU2IbQeXY20epaKwQ7OKwWuZqPsOs7pYVQ_Cptr0gkHmZ5DhpGmXkoaA"
    );
    headers.append("user-email", "nehab1605@gmail.com");
    const requestOptions = {
      method: "GET",
      headers: headers,
      redirect: "follow",
    };

    try {
      const response = await fetch(
        "https://www.universal-tutorial.com/api/getaccesstoken",
        requestOptions
      );
      const data = await response.json();
      const { auth_token } = data || {};
      setToken(auth_token);
      fetchCountries(auth_token); // Fetch countries after token is available
    } catch (error) {
      console.error("Error fetching token:", error);
    }
  };

  const fetchCountries = async (authToken) => {
    const headers = new Headers();
    headers.append("Authorization", `Bearer ${authToken}`);
    headers.append("Accept", "application/json");
    const requestOptions = {
      method: "GET",
      headers: headers,
    };

    try {
      const response = await fetch(
        "https://www.universal-tutorial.com/api/countries/",
        requestOptions
      );
      const data = await response.json();
      setCountries(data); // Update countries state
    } catch (error) {
      console.error("Error fetching countries:", error);
    }
  };

  const fetchStates = async (countryName) => {
    const headers = new Headers();
    headers.append("Authorization", `Bearer ${token}`);
    headers.append("Accept", "application/json");
    const requestOptions = {
      method: "GET",
      headers: headers,
    };

    try {
      const response = await fetch(
        `https://www.universal-tutorial.com/api/states/${countryName}`,
        requestOptions
      );
      const data = await response.json();
      setStates(data); // Update states state
    } catch (error) {
      console.error("Error fetching states:", error);
    }
  };

  const fetchCities = async (stateName) => {
    const headers = new Headers();
    headers.append("Authorization", `Bearer ${token}`);
    headers.append("Accept", "application/json");
    const requestOptions = {
      method: "GET",
      headers: headers,
    };

    try {
      const response = await fetch(
        `https://www.universal-tutorial.com/api/cities/${stateName}`,
        requestOptions
      );
      const data = await response.json();
      setCities(data); // Update cities state
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  useEffect(() => {
    fetchToken();
  }, []); // Fetch token and countries on mount

  const handleCountryChange = (countryName) => {
    setSelectedCountry(countryName);
    setSelectedState(null); // Reset state and city when country changes
    setCities([]);
    fetchStates(countryName); // Fetch states for selected country
  };

  const handleStateChange = (stateName) => {
    setSelectedState(stateName);
    fetchCities(stateName); // Fetch cities for selected state
  };

  return (
    <div className="p-4">
      <h1 className="text-lg font-bold">Country, State, and City Selection</h1>
      <div className="mt-4">
        {/* Country Selection */}
        {countries.length > 0 && (
          <select
            className="border p-2 rounded w-full mb-4 bg-black"
            onChange={(e) => handleCountryChange(e.target.value)}
            value={selectedCountry || ""}
          >
            <option value="">Select a Country</option>
            {countries.map((country) => (
              <option key={country.country_name} value={country.country_name}>
                {country.country_name}
              </option>
            ))}
          </select>
        )}

        {/* State Selection */}
        {states.length > 0 && (
          <select
            className="border p-2 rounded w-full mb-4 bg-black"
            onChange={(e) => handleStateChange(e.target.value)}
            value={selectedState || ""}
          >
            <option value="">Select a State</option>
            {states.map((state) => (
              <option key={state.state_name} value={state.state_name}>
                {state.state_name}
              </option>
            ))}
          </select>
        )}

        {/* City Selection */}
        {cities.length > 0 && (
          <select className="border p-2 rounded w-full mb-4 bg-black">
            <option value="">Select a City</option>
            {cities.map((city) => (
              <option key={city.city_name} value={city.city_name}>
                {city.city_name}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};

export default Country;
