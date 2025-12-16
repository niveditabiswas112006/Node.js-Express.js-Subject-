import './App.css';
import Employee from './pages/Employee';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import Header from './components/Header';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';


function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Employee />} />
          <Route path="/add-employee" element={<AddEmployee />} />
          <Route path="/edit-employee/:id" element={<EditEmployee />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
