// Imports
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom';

// Layouts
import { Root } from "./layouts/RootLayout";
import { ProfileLayout } from './layouts/ProfileLayout';

// Pages
import { Main, Error } from './modules/base';
import { Login, Register } from "./modules/auth";
import { AlbumSharer, ProfileSharer } from './modules/share';
import { AlbumCreator, AlbumsViewer, AlbumEditor, RegisteredProfiles, ProfileSettings } from './modules/profile';

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Root />} errorElement={<Error />}>
        <Route index path="/" element={<Main />} />
        <Route path="share/albums/:album_id" element={<AlbumSharer />} />
        <Route path="share/profiles/:profile_id" element={<ProfileSharer />} />
      </Route>
      <Route path="profile" element={<ProfileLayout />}>
        <Route path="settings" element={<ProfileSettings />} />
        <Route path="sites" element={<RegisteredProfiles />} />
        <Route path="galleries" element={<AlbumCreator />} />
        <Route path="albums" element={<AlbumsViewer />} />
        <Route path="albums/:album_id" element={<AlbumEditor />} />
      </Route>
      <Route path="login" element={<Login />}></Route>
      <Route path="register" element={<Register />}></Route>
    </>
  )
)

export default function App() {
  return (
    <RouterProvider router={router}>
    </RouterProvider>
  )
}
