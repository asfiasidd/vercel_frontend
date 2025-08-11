import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Routes from './Routes'  
import ErrorBoundary from './components/ErrorBoundary';
import './assets/styles.css'

function App() {
  return (
       <ErrorBoundary>
      <AuthProvider>
        <Navbar />
        <Routes />
      </AuthProvider>
    </ErrorBoundary>
  )
}

export default App