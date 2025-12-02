import { useState } from 'react'
import Invoice from './Invoice' // <-- Humne naya file import kiya
import './App.css'

function App() {
  // --- STATE ---
  // Ye decide karega ki abhi kya dikhana hai. 'calc' ya 'invoice'
  const [activeTab, setActiveTab] = useState('calc')

  // --- CALCULATOR LOGIC (Purana wala) ---
  const [income, setIncome] = useState('')
  const [expense, setExpense] = useState('')
  const [hours, setHours] = useState('')
  const [hourlyRate, setHourlyRate] = useState(0)

  const calculateRate = () => {
    if (!income || !hours) return
    const totalMonthlyNeed = parseFloat(income) + (parseFloat(expense) || 0)
    const totalHours = parseFloat(hours) * 22 
    const rate = totalMonthlyNeed / totalHours
    setHourlyRate(rate.toFixed(0))
  }

  return (
    <div className="app-container">
      {/* --- NAVIGATION BUTTONS --- */}
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setActiveTab('calc')}
          style={{ background: activeTab === 'calc' ? '#646cff' : '#444', marginRight: '10px' }}
        >
          Rate Calculator
        </button>
        <button 
          onClick={() => setActiveTab('invoice')}
          style={{ background: activeTab === 'invoice' ? '#646cff' : '#444' }}
        >
          Invoice Generator
        </button>
      </div>

      {/* --- CONDITIONAL RENDERING --- */}
      {/* Agar tab 'calc' hai toh ye dikhao */}
      {activeTab === 'calc' && (
        <>
          <h1>💰 Freelance Rate Calculator</h1>
          <div className="form-box">
            <label>Monthly Goal (₹):</label>
            <input type="number" placeholder="50000" value={income} onChange={(e) => setIncome(e.target.value)} />
            
            <label>Monthly Expenses (₹):</label>
            <input type="number" placeholder="2000" value={expense} onChange={(e) => setExpense(e.target.value)} />
            
            <label>Daily Work Hours:</label>
            <input type="number" placeholder="5" value={hours} onChange={(e) => setHours(e.target.value)} />
            
            <button onClick={calculateRate}>Calculate Rate</button>
          </div>
          {hourlyRate > 0 && (
            <div className="result-box">
              <h2>Tumhara Rate: ₹{hourlyRate} / hr</h2>
            </div>
          )}
        </>
      )}

      {/* Agar tab 'invoice' hai toh Invoice component dikhao */}
      {activeTab === 'invoice' && <Invoice />}
      
    </div>
  )
}

export default App