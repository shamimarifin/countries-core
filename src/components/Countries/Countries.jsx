

import React, { use, useState } from 'react'
import Country from '../Country/Country'
import './Countries.css'

const Countries = ({countriesPromise}) => {

    const countries = use(countriesPromise)
    const countriesData = countries.countries

    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    const handleVisitedcountries = (country)=> {
        // console.log('handle ', country)
        const newVisitors = [...visitedCountries, country]
        const collect = setVisitedCountries(newVisitors)
        
    }

    const handleVisitedFlag = (flag)=> {

      const newVisitedCountries = [...visitedFlags, flag]
      setVisitedFlags(newVisitedCountries)
    }

  return (
    <div>
      {/* Countries All */}
        <h1>In the countries: {countriesData.length}</h1>
        <h3>Total Country Visitors:{visitedCountries.length}</h3>
        <h3>Total Flags Visited : {visitedFlags.length}</h3>
        <ol>
           {
          visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
        }
        </ol>

        <div className='visited-countries'>
          {
            visitedFlags.map((flag, index)=>  <img src={flag} key={index}></img>)
          }
        </div>
        <div className='countries'>
            {
            countriesData.map(country=> <Country country={country} key={country.cca3.cca3} handleVisitedcountries={handleVisitedcountries} handleVisitedFlag={handleVisitedFlag}></Country>)
        }
        </div>
    </div>
  )
}

export default Countries