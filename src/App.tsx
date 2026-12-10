import { AppRouter } from './app/router';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { ContentProvider } from './hooks/useContent';

export default function App() {
  return (
    <ErrorBoundary>
      <ContentProvider>
        <AppRouter />
      </ContentProvider>
    </ErrorBoundary>
  );
}
