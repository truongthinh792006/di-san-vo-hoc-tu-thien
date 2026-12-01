import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HeritageProvider } from './context/HeritageContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { BiographyPage } from './pages/BiographyPage';
import { DojoPage } from './pages/DojoPage';
import { MartialHeritagePage } from './pages/MartialHeritagePage';
import { DisciplesPage } from './pages/DisciplesPage';
import { GalleryPage } from './pages/GalleryPage';
import { PressPage } from './pages/PressPage';
import { ContributePage } from './pages/ContributePage';
import { AdminPage } from './pages/AdminPage';
import { AboutProjectPage } from './pages/AboutProjectPage';
import { SourcesCopyrightPage } from './pages/SourcesCopyrightPage';
import { AdminGuidePage } from './pages/AdminGuidePage';

export const App: React.FC = () => {
  return (
    <HeritageProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="cuoc-doi" element={<BiographyPage />} />
            <Route path="vo-duong-tu-thien" element={<DojoPage />} />
            <Route path="di-san-vo-hoc" element={<MartialHeritagePage />} />
            <Route path="the-he-mon-sinh" element={<DisciplesPage />} />
            <Route path="thu-vien-di-san" element={<GalleryPage />} />
            <Route path="bao-chi-tu-lieu" element={<PressPage />} />
            <Route path="luu-but-gop-tu-lieu" element={<ContributePage />} />
            <Route path="quan-tri" element={<AdminPage />} />
            <Route path="gioi-thieu-du-an" element={<AboutProjectPage />} />
            <Route path="nguon-tu-lieu-ban-quyen" element={<SourcesCopyrightPage />} />
            <Route path="huong-dan-quan-tri" element={<AdminGuidePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </HeritageProvider>
  );
};

export default App;
