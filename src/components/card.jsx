import React from 'react'
import {Settings} from 'lucide-react'
import {Instagram} from 'lucide-react'
import {Linkedin} from 'lucide-react'
import {Github} from 'lucide-react'

const Card = (props) => {
  return (
     
 
<div className="card">
        <div className="setting-icon"><Settings color='#8A75E3' /></div>
        <div className="profile-image"><img src= {props.profilepic} alt="" /></div>
        <div className="user-info">
          <h2>{props.name}</h2>
          <p>{props.role}</p>
        </div>
        <div className="social-media">
          <a href="#" className='btn-social-media'>
            <span className='icon'><Instagram /></span>
            <span className='text'>Instagram</span>
          </a>
          <a href="#" className='btn-social-media'>
            <span className='icon'><Linkedin /></span>
            <span className='text'>Linkedin</span>
          </a>
          <a href="#" className='btn-social-media'>
            <span className='icon'><Github /></span>
            <span className='text'>Github</span>
          </a>
        </div>
      </div>


  )
}

export default Card