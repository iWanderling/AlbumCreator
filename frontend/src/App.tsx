// Imports
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'

// Layouts
import Root from "./layouts/Root"
import ProfileLayout from './layouts/ProfileLayout'

// Pages
import Main from './pages/basic/Main/Main'
import Error from "./pages/basic/Error/Error"
import Album from "./pages/community/Album/Album"
import Settings from "./pages/profile/pages/ProfileSettings"
import Profile from "./pages/community/Profile/Profile"
import Login from './pages/auth/Login/Login'
import Register from './pages/auth/Register/Register'
import RegisteredProfiles from './pages/profile/pages/RegisteredProfiles'
import Albums from './pages/profile/pages/AlbumsViewer'
import AlbumCreator from './pages/profile/pages/AlbumCreator'
import EditAlbums from "./pages/profile/pages/AlbumEditor"

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Root />} errorElement={<Error />}>
        <Route index path="/" element={<Main />} />
        <Route path="share/albums/:album_id" element={<Album />} />
        <Route path="share/profiles/:profile_id" element={<Profile />} />
      </Route>
      <Route path="profile" element={<ProfileLayout />}>
        <Route path="settings" element={<Settings />} />
        <Route path="sites" element={<RegisteredProfiles />} />
        <Route path="galleries" element={<AlbumCreator />} />
        <Route path="albums" element={<Albums />} />
        <Route path="albums/:album_id" element={<EditAlbums />} />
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
