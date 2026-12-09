// Imports
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'

// Layouts
import Root from "./layouts/Root"
import ProfileLayout from './layouts/ProfileLayout'

// Pages
import Main from './pages/basic/Main/Main'
import Error from "./pages/basic/Error/Error"
import Album from "./pages/community/Album/Album"
import Profile from "./pages/community/Profile/Profile"
import { Login, Register } from "./pages/auth/";
import { AlbumCreator, AlbumsViewer, AlbumEditor, RegisteredProfiles, ProfileSettings } from './pages/profile';

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Root />} errorElement={<Error />}>
        <Route index path="/" element={<Main />} />
        <Route path="share/albums/:album_id" element={<Album />} />
        <Route path="share/profiles/:profile_id" element={<Profile />} />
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
