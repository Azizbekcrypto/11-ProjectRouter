import { Route, Routes } from 'react-router-dom';
import { MainLayout } from './layout/main-layout';
import { Home } from './pages/home/home';
import { NewBookDetail } from './pages/newbok-detail/newbook-detail';
import { AudiobookDetail } from './pages/audiobook-detail/audiobook-detail';
import { NotFound } from './pages/not-found/not-found';
import { ProfileLayout } from './layout/profile-layout';
import { obunaBolish } from './pages/profile/obuna.bolish';
import { xisob } from './pages/profile/xisob';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="new-book/:id" element={<NewBookDetail />} />
          <Route path="audio-book/:id" element={<AudiobookDetail />} />
          <Route path="profile" element={<ProfileLayout />}>
            <Route index element={<obunaBolish />} />
            <Route path="xisob" element={<xisob />} />
            <Route path="orders" element={<Orders />} />
            <Route path="change-account" element={<ChangeAccount />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
