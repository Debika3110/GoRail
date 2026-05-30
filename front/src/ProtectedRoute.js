import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, type }) {
  const userToken = localStorage.getItem('token');
  const adminToken = localStorage.getItem('adminToken');

  // ✅ User protection
  if (type === "user" && !userToken) {
    return <Navigate to="/User" replace />;
  }

  // ✅ Admin protection
  if (type === "admin" && !adminToken) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}