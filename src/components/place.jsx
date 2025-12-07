import { faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Place = () => {
  return (
    <div>
      <i> <FontAwesomeIcon icon={faLocationDot} /> </i> <strong>London</strong>, United Kingdom
    </div>
  )
}

export default Place
