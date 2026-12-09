import { MainHeader } from '../components/Headers/MainHeader';
import { MainFooter } from '../components/Footers/MainFooter';
import { Outlet } from 'react-router-dom';

export function Root() {
  return (
    <>
      <MainHeader />
      <Outlet />
      <MainFooter />
    </>
  )
}
