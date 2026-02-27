import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import RoomList from './components/RoomList';
import ReservationForm from './components/ReservationForm';
import ReservationList from './components/ReservationList';
import Login from './components/Login';
import Signup from './components/Signup';
import PrivateRoute from './components/PrivateRoute';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App min-vh-100">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<RoomList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route element={<PrivateRoute />}>
              <Route path="/book" element={<ReservationForm />} />
              <Route path="/reservations" element={<ReservationList />} />
              <Route path="/profile" element={
                <div className="container py-5">
                  <div className="card shadow border-0 p-5 text-center">
                    <h2>User Profile</h2>
                    <p>Welcome to your personal dashboard.</p>
                  </div>
                </div>
              } />
            </Route>
          </Routes>
        </main>
        <footer className="py-4 bg-white mt-auto border-top">
          <div className="container text-center">
            <p className="text-muted mb-0">&copy; 2026 DreamStay Hotel Platform. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
