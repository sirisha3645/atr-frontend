import BookingForm from './BookingForm';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import AvailablePage from './AvailablePage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<BookingForm />} />
          <Route path="/available" element={<AvailablePage />} />
        </Routes>
        <ToastContainer />
      </div>
    </Router>
  );
}


export default App;


-