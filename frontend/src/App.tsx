// Imports
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'

// Layouts
import Root from "./layouts/Root"
import ProfileLayout from './layouts/ProfileLayout'

// Pages
import Main from './pages/basic/Main/Main'
import Error from "./pages/basic/Error/Error"
import Album from "./pages/community/Album/Album"
import Settings from "./pages/profilesettings/Settings/Settings"
import Profile from "./pages/community/Profile/Profile"
import Login from './pages/auth/Login/Login'
import Register from './pages/auth/Register/Register'
import Sites from './pages/profilesettings/Sites/Sites'
import MyAlbums from './pages/profilesettings/MyAlbums/MyAlbums'
import Galleries from './pages/profilesettings/Galleries/Galleries'
import EditAlbums from "./pages/profilesettings/EditAlbums/EditAlbums"

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<Root />} errorElement={<Error />}>
        <Route index path="/" element={<Main />} />
      </Route>
      <Route path="profile" element={<ProfileLayout />}>
        <Route path="settings" element={<Settings />} />
        <Route path="sites" element={<Sites />} />
        <Route path="galleries" element={<Galleries />} />
        <Route path="albums" element={<MyAlbums />} />
      </Route>
      <Route path="share/albums/:album_id" element={<Album />} />
      <Route path="share/profiles/:profile_id" element={<Profile />} />
      <Route path="profile/albums/:album_id" element={<EditAlbums />} />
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
