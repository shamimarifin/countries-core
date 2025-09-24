import { use, useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedcountries, handleVisitedFlag }) => {
  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    //  setVisited(true)
    // if(visited){
    //   setVisited(false)
    // }else{
    //   setVisited(true)

    // setVisited(visited ? false : true)
    setVisited(!visited);
    handleVisitedcountries(country);
  };

  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
      <h3>{country.name.common}</h3>
      <p>Population : {country.population.population}</p>
      <p>
        {country.area.area}{" "}
        {country.area.area > 30000 ? "Big Country" : "Small Country"}
      </p>

      <div className="d-flex">
        <button onClick={handleVisited}>
          {visited ? "Visited" : "Not Visited"}
        </button>

        <button onClick={()=> {
          handleVisitedFlag(country?.flags?.flags?.png)
        }}>Add Visited flag</button>
      </div>
    </div>
  );
};

export default Country;
