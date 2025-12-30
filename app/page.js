// /app/page.js
import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ 
      padding: '50px', 
      maxWidth: '800px', 
      margin: '0 auto',
      fontFamily: 'system-ui, sans-serif' 
    }}>
      <h1 style={{ color: '#1a1a2e', marginBottom: '20px' }}>
        GP - Header Parser Microservice
      </h1>
      
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '25px', 
        textAlign: 'center',
        borderRadius: '8px',
        border: '1px solid #dee2e6',
        marginBottom: '30px'
      }}>
        <h2 style={{ color: '#0a0a23', marginBottom: '15px' }}>
          Example Usage:
        </h2>
        <code style={{ 
          display: 'block', 
          backgroundColor: '#2d3748', 
          color: 'white', 
          padding: '15px',
          borderRadius: '5px',
          marginBottom: '10px',
          overflowX: 'auto'
        }}>
          <a 
            href="/api/whoami" 
            style={{ color: '#63b3ed', textDecoration: 'none' }}
          >
            [base url]/api/whoami
          </a>
        </code>
        
        <h2 style={{ color: '#0a0a23', marginTop: '25px', marginBottom: '15px' }}>
          Example Output:
        </h2>
        <pre style={{ 
          backgroundColor: '#2d3748', 
          color: 'white', 
          padding: '15px',
          borderRadius: '5px',
          overflowX: 'auto',
          fontSize: '14px'
        }}>
{`{
  "ipaddress": "159.20.14.100",
  "language": "en-US,en;q=0.5",
  "software": "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:50.0) Gecko/20100101 Firefox/50.0"
}`}
        </pre>
      </div>
      
      <div style={{ 
        backgroundColor: '#fff3cd', 
        border: '1px solid #ffeaa7',
        padding: '15px',
        borderRadius: '5px',
        marginTop: '30px'
      }}>
        <p style={{ color: '#856404', margin: 0 }}>
          <strong>Note:</strong> This is a FreeCodeCamp API Project
        </p>
      </div>
      
      <footer style={{ 
        marginTop: '50px', 
        textAlign: 'center', 
        color: '#6c757d',
        fontSize: '14px'
      }}>
        <p>Click the link above or test the API directly at: <code>/api/whoami</code></p>
        <p>By: Guilbert Paz</p> 
      </footer>
    </main>
  )
}