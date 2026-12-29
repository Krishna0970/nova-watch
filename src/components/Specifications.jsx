import React from 'react'
import specs from '../data/specs'
import './Specifications.css'

const Specifications = () => {
  return (
    <section className="specifications">
      <h2>Technical Specifications</h2>

      <div className="specs-container">
        {specs.map((s) => (
          <div className="spec-card" key={s.id}>
            <h3>{s.title}</h3>
            <p>{s.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Specifications