import React from 'react'
import features from '../data/features'
import './Features.css'

const Features = () => {
  return (
    <div className="features-main-card">
      {features.map((f) => (
        <div key={f.id} className="card">
          <div className="icon">
            {f.icon}
          </div>

          <div className="right-side">
            <h3 className="title">{f.title}</h3>
            <p className="description">{f.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Features