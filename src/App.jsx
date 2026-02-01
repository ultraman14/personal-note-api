import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { FiArchive, FiHome, FiSun, FiMoon, FiLogOut } from "react-icons/fi";

import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import { LocaleProvider, useLocale } from "./contexts/LocaleContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

import HomePage from "./pages/HomePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import AddNotePage from "./pages/AddNotePage";
import ArchivePage from "./pages/ArchivePage";
import NotFoundPage from "./pages/NotFoundPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import LoadingSpinner from "./components/LoadingSpinner";

function ProtectedRoute({ children }) {
  const { accessToken, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function GuestRoute({ children }) {
  const { accessToken, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (accessToken) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale } = useLocale();
  const { user, logoutUser } = useAuth();

  return (
    <div className="app-container">
      <header>
        <h1>
          <Link to="/">
            {locale === "id" ? "Aplikasi Catatan" : "Notes App"}
          </Link>
        </h1>
        {user && (
          <nav className="navigation">
            <ul>
              <li>
                <Link to="/" title={locale === "id" ? "Beranda" : "Home"}>
                  <FiHome />
                </Link>
              </li>
              <li>
                <Link
                  to="/archives"
                  title={locale === "id" ? "Arsip" : "Archives"}
                >
                  <FiArchive />
                </Link>
              </li>
            </ul>
          </nav>
        )}
        <button className="toggle-theme" onClick={toggleTheme}>
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </button>
        <button className="toggle-locale" onClick={toggleLocale}>
          {locale === "id" ? "EN" : "ID"}
        </button>
        {user && (
          <button className="button-logout" onClick={logoutUser}>
            <FiLogOut /> {user.name}
          </button>
        )}
      </header>
      <main>
        <Routes>
          <Route
            path="/login"
            element={
              <GuestRoute>
                <LoginPage />
              </GuestRoute>
            }
          />
          <Route
            path="/register"
            element={
              <GuestRoute>
                <RegisterPage />
              </GuestRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/archives"
            element={
              <ProtectedRoute>
                <ArchivePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notes/new"
            element={
              <ProtectedRoute>
                <AddNotePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notes/:id"
            element={
              <ProtectedRoute>
                <NoteDetailPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LocaleProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </LocaleProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
