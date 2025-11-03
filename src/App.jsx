import { Route, Routes } from 'react-router-dom';
import { MainLayout } from './layout/main-layout';
import { Home } from './pages/home/home';
import { NewBookDetail } from './pages/newbok-detail/newbook-detail';
import { AudiobookDetail } from './pages/audiobook-detail/audiobook-detail';
import { NotFound } from './pages/not-found/not-found';
import  ProfileLayout  from './layout/profile-layout';
import  ObunaBolish  from './pages/profile/obuna.bolish';
import  Xisob  from './pages/profile/xisob';
import { Kitoblarim } from './pages/profile/kitoblarim';
import  Saqlanganlar  from './pages/profile/saqlanganlar';
import  Sozlamalar  from './pages/profile/sozlamalar';


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="new-book/:id" element={<NewBookDetail />} />
          <Route path="audio-book/:id" element={<AudiobookDetail />} />
          <Route path="profile" element={<ProfileLayout />}>
            <Route index element={<ObunaBolish />} />
            <Route path="xisob" element={<Xisob />} />
            <Route path="kitoblarim" element={<Kitoblarim />} />
            <Route path="saqlanganlar" element={<Saqlanganlar />} />
            <Route path="sozlamalar" element={<Sozlamalar />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
