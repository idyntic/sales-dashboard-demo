import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { OverviewPage } from '@/pages/OverviewPage';
import { TeamPage } from '@/pages/TeamPage';
import { DealsPage } from '@/pages/DealsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/deals" element={<DealsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
