import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { KnowledgePage } from './pages/KnowledgePage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { VocabularyPage } from './pages/VocabularyPage';
import { ExercisesPage } from './pages/ExercisesPage';
import { CreateExercisePage } from './pages/CreateExercisePage';
import { GenerateExercisePage } from './pages/GenerateExercisePage';
import { PracticePage } from './pages/PracticePage';
import { SettingsPage } from './pages/SettingsPage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/knowledge" element={<KnowledgePage />} />
            <Route path="/knowledge/lesson/:id" element={<LessonDetailPage />} />
            <Route path="/vocabulary" element={<VocabularyPage />} />
            <Route path="/exercises" element={<ExercisesPage />} />
            <Route path="/create" element={<CreateExercisePage />} />
            <Route path="/generate" element={<GenerateExercisePage />} />
            <Route path="/practice/:id" element={<PracticePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
