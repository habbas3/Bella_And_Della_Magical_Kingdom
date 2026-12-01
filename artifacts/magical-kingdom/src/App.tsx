import { type ReactNode } from 'react';
import { ErrorBoundary } from '@/components/error-boundary';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import { GameProvider } from '@/store/game';
import { Caption, CelebrationLayer, RestReminder } from '@/components/kit';
import SelectPage from '@/pages/select/SelectPage';
import MapPage from '@/pages/map/MapPage';
import GardenPage from '@/pages/garden/GardenPage';
import NurseryPage from '@/pages/nursery/NurseryPage';
import DressUpPage from '@/pages/dressup/DressUpPage';
import PuzzlePage from '@/pages/puzzles/PuzzlePage';
import ArtPage from '@/pages/art/ArtPage';
import MissionsPage from '@/pages/missions/MissionsPage';
import StoriesPage from '@/pages/stories/StoriesPage';
import CastlePage from '@/pages/castle/CastlePage';
import SisterPage from '@/pages/sister/SisterPage';
import TreasurePage from '@/pages/treasure/TreasurePage';
import ParentPage from '@/pages/parent/ParentPage';

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={SelectPage} />
        <Route path="/map" component={MapPage} />
        <Route path="/garden" component={GardenPage} />
        <Route path="/nursery" component={NurseryPage} />
        <Route path="/dress-up" component={DressUpPage} />
        <Route path="/puzzles" component={PuzzlePage} />
        <Route path="/art" component={ArtPage} />
        <Route path="/missions" component={MissionsPage} />
        <Route path="/stories" component={StoriesPage} />
        <Route path="/castle" component={CastlePage} />
        <Route path="/sister" component={SisterPage} />
        <Route path="/treasure" component={TreasurePage} />
        <Route path="/parent" component={ParentPage} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <GameProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <Router />
      </WouterRouter>
      <Caption />
      <CelebrationLayer />
      <RestReminder />
    </GameProvider>
  );
}

export default App;
