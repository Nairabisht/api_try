import Link from "next/link";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [navbar, setNavbar] = useState(false);
  const [data, setData] = useState([]); // To store API response
  const [searchQuery, setSearchQuery] = useState(""); // To store the search input
  const [filteredData, setFilteredData] = useState([]); // To store filtered data
  const [isLoading, setIsLoading] = useState(true); 
    const fetchData = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const resData = await response.json(); 
      console.log("API Data:", resData);
      setData(resData);
      setIsLoading(false);
      setFilteredData(resData); // Initialize filteredData with all data
    } catch (error) {
       setIsLoading(false);
      console.error("Error fetching data:", error);
    }
  };


  useEffect(() => {
    fetchData();
  }, []); // Fetch data once on component mount

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase(); // Convert to lowercase for case-insensitive search
    setSearchQuery(query);

    // Filter data based on search query
    const filtered = data.filter((item) =>
      item.title.toLowerCase().includes(query) // Check if title contains the search query
    );
    setFilteredData(filtered);
  };

  const handleClick = () => {
    setNavbar(!navbar);
    console.log("Button clicked!");
  };
 if (isLoading){
  return(
    <h1> Loading....</h1>
  );
 }
  return (
    <>
      <nav className="flex items-center flex-wrap bg-white p-3 position-fixed">
        <Link legacyBehavior href="/">
          <a className="inline-flex items-center p-2 mr-4">
            <span className="text-xl text-blue-900 font-bold tracking-wide">
              My App
            </span>
          </a>
        </Link>
        <div className="flex-grow mx-4">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search..."
            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-600"
          />
        </div>
        <button
          className="inline-flex p-3 hover:bg-blue-500 rounded text-slate-600 ml-auto hover:text-white outline-none"
          onClick={handleClick}
        >
          GET
        </button>
      </nav>

      <div className="mt-4 p-4">
        {filteredData.length > 0 ? (
          <table className="min-w-full border-collapse">
            <thead>
              <tr>
                <th className="border p-2">Id</th>
                <th className="border p-2">Title</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  <td className="border p-2">{item.id}</td>
                  <td className="border p-2">{item.title}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No results found for `{searchQuery}`.</p>
        )}
      </div>
    </>
  );
};

export default Navbar;
