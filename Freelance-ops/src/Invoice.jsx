import { useState } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import './App.css'

function Invoice() {
  const [clientName, setClientName] = useState('')
  const [service, setService] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [isDownloading, setIsDownloading] = useState(false)

  // --- PDF DOWNLOAD FUNCTION ---
  const handleDownload = () => {
    const input = document.getElementById('invoice-preview')
    setIsDownloading(true) // Button disable kar denge processing ke time

    // 1. HTML element ka screenshot lo
    html2canvas(input, { scale: 2 }).then((canvas) => {
      // 2. Image data banao
      const imgData = canvas.toDataURL('image/png')
      
      // 3. PDF initialize karo (p = portrait, mm = millimeters, a4 size)
      const pdf = new jsPDF('p', 'mm', 'a4')
      
      // 4. Image ko PDF me fit karo
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      
      // 5. Save karo
      pdf.save(`invoice_${clientName || 'client'}.pdf`)
      
      setIsDownloading(false) // Button wapas enable
    })
  }

  return (
    <div className="invoice-container">
      <h2>🧾 Invoice Generator</h2>
      
      {/* FORM SECTION */}
      <div className="form-box">
        <label>Client Name:</label>
        <input 
          type="text" 
          placeholder="e.g. Rahul Agency" 
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
        />
        <label>Service:</label>
        <input 
          type="text" 
          placeholder="e.g. Website Design" 
          value={service}
          onChange={(e) => setService(e.target.value)}
        />
        <label>Amount (₹):</label>
        <input 
          type="number" 
          placeholder="e.g. 15000" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <label>Date:</label>
        <input 
          type="date" 
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* PREVIEW SECTION (Iska Screenshot liya jayega) */}
      <div className="preview-box" id="invoice-preview">
        <div className="invoice-header">
          <h3 style={{margin: 0}}>INVOICE</h3>
          <p style={{margin: 0}}>Date: {date}</p>
        </div>
        
        <div className="invoice-body">
          <p><strong>Billed To:</strong> {clientName || 'Client Name'}</p>
          <hr style={{border: '1px solid #ccc'}}/>
          
          <div className="invoice-item">
            <span>{service || 'Service Description'}</span>
            <span>₹{amount || '0'}</span>
          </div>
          
          <hr style={{border: '1px solid #ccc'}}/>
          
          <div className="invoice-total">
            <span>TOTAL AMOUNT</span>
            <span>₹{amount || '0'}</span>
          </div>
          
          <div style={{marginTop: '30px', fontSize: '0.8rem', color: '#666', textAlign: 'center'}}>
            <p>Thank you for your business!</p>
          </div>
        </div>
      </div>

      <button 
        className="download-btn" 
        onClick={handleDownload}
        disabled={isDownloading}
        style={{ marginTop: '20px' }}
      >
        {isDownloading ? 'Generating PDF...' : 'Download PDF ⬇️'}
      </button>
    </div>
  )
}

export default Invoice