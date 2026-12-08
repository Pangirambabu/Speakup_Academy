import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';

const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const SpokenEnglishPage = lazy(() => import('./pages/SpokenEnglishPage'));
const VoicePracticePage = lazy(() => import('./pages/VoicePracticePage'));
const EnglishToTeluguPage = lazy(() => import('./pages/EnglishToTeluguPage'));
const VocabularyPage = lazy(() => import('./pages/VocabularyPage'));
const QuizCenterPage = lazy(() => import('./pages/QuizCenterPage'));
const GrammarPage = lazy(() => import('./pages/GrammarPage'));
const ListeningPage = lazy(() => import('./pages/ListeningPage'));
const ReadingPage = lazy(() => import('./pages/ReadingPage'));
const WritingPage = lazy(() => import('./pages/WritingPage'));
const DailyChallengePage = lazy(() => import('./pages/DailyChallengePage'));
const AiTutorPage = lazy(() => import('./pages/AiTutorPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-center" role="status">
          Loading page...
        </div>
      }
    >
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <HomePage />
            </PublicLayout>
          }
        />
        <Route
          path="/login"
          element={
            <PublicLayout>
              <LoginPage />
            </PublicLayout>
          }
        />
        <Route
          path="/register"
          element={
            <PublicLayout>
              <RegisterPage />
            </PublicLayout>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <DashboardPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/spoken-english"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <SpokenEnglishPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/voice-practice"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <VoicePracticePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/english-to-telugu"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <EnglishToTeluguPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/vocabulary"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <VocabularyPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz-center"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <QuizCenterPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/grammar"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <GrammarPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/listening"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ListeningPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reading"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ReadingPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/writing"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <WritingPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/daily-challenge"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <DailyChallengePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-tutor"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AiTutorPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <ProfilePage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <AdminPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
