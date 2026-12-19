import { useEffect, useState } from 'react';
import { ALL_LESSONS, getLessonById } from './data/lessons';
import { AssessmentResult, PageRoute, ProgressState, SimulationId } from './types';
import { loadProgress, resetProgress, saveProgress } from './utils/storage';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { LessonsIndexPage } from './components/LessonsIndexPage';
import { LessonViewerPage } from './components/LessonViewerPage';
import { PlaygroundPage } from './components/PlaygroundPage';
import { ProgressPage } from './components/ProgressPage';
import { GlossaryPage } from './components/GlossaryPage';
import { FactsPage } from './components/FactsPage';
import { FinalAssessmentPage } from './components/FinalAssessmentPage';

export default function App() {
  const [page, setPage] = useState<PageRoute>('home');
  const [activeLessonId, setActiveLessonId] = useState<number>(1);
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(0);
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());

  // Persist progress changes and apply accessibility text size
  useEffect(() => {
    saveProgress(progress);
    document.documentElement.style.setProperty('--font-scale', String(progress.fontScale));
  }, [progress]);

  const navigate = (nextPage: PageRoute) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLesson = (lessonId: number, sectionIndex = 0) => {
    setActiveLessonId(lessonId);
    setActiveSectionIndex(sectionIndex);
    setPage('lesson');
    setProgress((prev) => ({
      ...prev,
      lastVisitedLessonId: lessonId,
      lastVisitedSectionIndex: sectionIndex,
      startedLessons: prev.startedLessons.includes(lessonId)
        ? prev.startedLessons
        : [...prev.startedLessons, lessonId],
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const changeSection = (idx: number) => {
    setActiveSectionIndex(idx);
    setProgress((prev) => ({
      ...prev,
      lastVisitedLessonId: activeLessonId,
      lastVisitedSectionIndex: idx,
    }));
  };

  const completeLesson = (lessonId: number) => {
    setProgress((prev) => ({
      ...prev,
      startedLessons: prev.startedLessons.includes(lessonId)
        ? prev.startedLessons
        : [...prev.startedLessons, lessonId],
      completedLessons: prev.completedLessons.includes(lessonId)
        ? prev.completedLessons
        : [...prev.completedLessons, lessonId],
    }));
  };

  const recordQuizScore = (lessonId: number, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.quizScores[lessonId];
      const best =
        !existing || score >= existing.score ? { score, total } : existing;
      return {
        ...prev,
        quizScores: { ...prev.quizScores, [lessonId]: best },
      };
    });
  };

  const recordSimulation = (id: SimulationId) => {
    setProgress((prev) =>
      prev.completedSimulations.includes(id)
        ? prev
        : { ...prev, completedSimulations: [...prev.completedSimulations, id] }
    );
  };

  const handleSaveAssessment = (result: AssessmentResult) => {
    setProgress((prev) => ({ ...prev, assessmentResult: result }));
  };

  const handleUpdateCertName = (certificateName: string) => {
    setProgress((prev) => ({ ...prev, certificateName }));
  };

  const handleChangeFontScale = (fontScale: number) => {
    setProgress((prev) => ({ ...prev, fontScale }));
  };

  const handleResetProgress = () => {
    setProgress(resetProgress());
  };

  const currentLesson = getLessonById(activeLessonId) ?? ALL_LESSONS[0];

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header currentPage={page} onNavigate={navigate} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
        {page === 'home' && (
          <HomePage
            lessons={ALL_LESSONS}
            progress={progress}
            onStartLesson={openLesson}
            onNavigate={navigate}
          />
        )}

        {page === 'lessons' && (
          <LessonsIndexPage
            lessons={ALL_LESSONS}
            progress={progress}
            onStartLesson={openLesson}
          />
        )}

        {page === 'lesson' && (
          <LessonViewerPage
            lesson={currentLesson}
            sectionIndex={activeSectionIndex}
            totalLessons={ALL_LESSONS.length}
            progress={progress}
            onChangeSection={changeSection}
            onCompleteLesson={completeLesson}
            onQuizComplete={recordQuizScore}
            onSimulationComplete={recordSimulation}
            onGoToLesson={(id) => openLesson(id, 0)}
            onBackToLessons={() => navigate('lessons')}
          />
        )}

        {page === 'playground' && (
          <PlaygroundPage
            progress={progress}
            onSimulationComplete={recordSimulation}
          />
        )}

        {page === 'progress' && (
          <ProgressPage
            lessons={ALL_LESSONS}
            progress={progress}
            onStartLesson={(id) => openLesson(id, 0)}
            onNavigate={navigate}
            onResetProgress={handleResetProgress}
          />
        )}

        {page === 'glossary' && <GlossaryPage />}

        {page === 'facts' && <FactsPage onOpenLesson={(id) => openLesson(id, 0)} />}

        {page === 'assessment' && (
          <FinalAssessmentPage
            progress={progress}
            onSaveResult={handleSaveAssessment}
            onUpdateCertName={handleUpdateCertName}
            onOpenLesson={(id) => openLesson(id, 0)}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        fontScale={progress.fontScale}
        onChangeFontScale={handleChangeFontScale}
      />
    </div>
  );
}
