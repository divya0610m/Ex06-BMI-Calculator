# Ex06 BMI Calculator
## Date: 08.12.26

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
App.jsx
```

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
``` 
App.css
```

body {
  background: linear-gradient(to bottom right, #d8f3dc, #b7e4c7, #ffffff);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
}

.page {
  text-align: center;
  margin-top: 60px;
  padding: 20px;
}

input {
  display: block;
  padding: 12px;
  margin: 15px auto;
  width: 220px;
  border-radius: 8px;
  border: 1px solid #95b99e;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #2d6a4f;
}

button {
  padding: 12px 25px;
  background: #40916c;
  border: none;
  color: white;
  font-size: 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

button:hover {
  background: #1b4332;
}

.result {
  margin-top: 25px;
  font-size: 18px;
  color: #1b4332;
}

.error {
  color: #d00000;
  font-size: 14px;
}

```


## OUTPUT

![alt text](<Screenshot 2026-12-08 105545.png>)

![alt text](<Screenshot 2026-12-08 105619.png>)

![alt text](<Screenshot 2026-12-08 105632.png>)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.