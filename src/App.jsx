
import React, { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'

function Home() {
  return (
    <div className="page">
      <h1>BMI Calculator</h1>
      <Link to="/bmi">
        <button>Go to Calculator</button>
      </Link>
    </div>
  )
}

function Calculator() {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const calculateBMI = () => {
    if (weight === '' || height === '') {
      setError('Please enter both height and weight')
      return
    }

    if (Number(weight) <= 0 || Number(height) <= 0) {
      setError('Please enter valid numbers')
      return
    }

    const h = Number(height) / 100
    const result = Number(weight) / (h * h)

    let category = ''

    if (result < 18.5) category = 'Underweight'
    else if (result < 25) category = 'Normal weight'
    else if (result < 30) category = 'Overweight'
    else category = 'Obesity'

    navigate('/result', {
      state: {
        bmi: result.toFixed(2),
        category: category
      }
    })
  }

  return (
    <div className="page">
      <h2>BMI Calculator</h2>

      <input
        type="number"
        step="any"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        step="any"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button onClick={calculateBMI}>Calculate</button>
    </div>
  )
}

function Result() {
  const navigate = useNavigate()
  const location = useLocation()
  const result = location.state

  return (
    <div className="page">
      <h2>BMI Result</h2>

      {result ? (
        <div className="result">
          <p><strong>BMI:</strong> {result.bmi}</p>
          <p><strong>Category:</strong> {result.category}</p>
        </div>
      ) : (
        <p>Please calculate your BMI first.</p>
      )}

      <button onClick={() => navigate('/bmi')}>
        Calculate Again
      </button>
    </div>
  )
}

import { useLocation } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bmi" element={<Calculator />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  )
}

export default App