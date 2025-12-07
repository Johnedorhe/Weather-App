import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Search = () => {
  return (
    <div className='relative'>
        <div>
        <i className='absolute p-0.5 px-1.5'> <FontAwesomeIcon icon={faSearch} style={{opacity: 0.6}} size='lg'/> </i>
        <input type="text" name='search-city' placeholder='Search city...' className='text-center border rounded-2xl' />
        </div>
    </div>
  )
}

export default Search
