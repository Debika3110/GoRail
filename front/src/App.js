import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import User from './User';
import Dashboard from './Dashboard';
import PNRStatus from './PNRStatus';
import BookingForm from './BookingForm';
import BookingDetails from './BookingDetails';
import CancelPage from './CancelPage';
import Profile from './Profile';
import PaymentPage from './PaymentPage';
import AdminDashboard from './AdminDashboard';
import ManageTickets from './ManageTickets';
import TrainSchedule from './TrainSchedule';
import ScheduleTrainForm from './ScheduleTrainForm';
import Reservation from './Reservation';
import Refund from './Refund'; 
import Admin from './admin';
import ProtectedRoute from './ProtectedRoute';
import PaymentMethodPage from './PaymentMethodPage';

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* PUBLIC ROUTES */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/User" element={<User />} />
        <Route path="/admin" element={<Admin />} />

        {/* ✅ USER PROTECTED ROUTES */}
        <Route
          path="/pnrstatus"
          element={
            <ProtectedRoute type="user">
              <PNRStatus />
            </ProtectedRoute>
          }
        />

        <Route
          path="/BookingForm"
          element={
            <ProtectedRoute type="user">
              <BookingForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookingdetails"
          element={
            <ProtectedRoute type="user">
              <BookingDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cancelpage"
          element={
            <ProtectedRoute type="user">
              <CancelPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/Profile"
          element={
            <ProtectedRoute type="user">
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/paymentpage"
          element={
            <ProtectedRoute type="user">
              <PaymentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/paymentmethodpage"
          element={
            <ProtectedRoute type="user">
              <PaymentMethodPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reservation"
          element={
            <ProtectedRoute type="user">
              <Reservation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/refund"
          element={
            <ProtectedRoute type="user">
              <Refund />
            </ProtectedRoute>
          }
        />

        {/* ✅ ADMIN PROTECTED ROUTES */}
        <Route
          path="/admindashboard"
          element={
            <ProtectedRoute type="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/manage-tickets"
          element={
            <ProtectedRoute type="admin">
              <ManageTickets />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trainschedule"
          element={
            <ProtectedRoute type="admin">
              <TrainSchedule />
            </ProtectedRoute>
          }
        />

        <Route
          path="/scheduletrainform"
          element={
            <ProtectedRoute type="admin">
              <ScheduleTrainForm />
            </ProtectedRoute>
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </Router>
  );
}

export default App;