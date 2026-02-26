import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Overview } from './pages/Overview';
import { Policy } from './pages/Policy';
import { Government } from './pages/Government';
import { Holdings } from './pages/Holdings';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Overview />} />
          <Route path="policy" element={<Policy />} />
          <Route path="government" element={<Government />} />
          <Route path="holdings" element={<Holdings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
