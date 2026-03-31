import { Outlet } from 'react-router-dom';
import TopNavBar from './TopNavBar';
import SideNavBar from './SideNavBar';
import BottomNavBar from './BottomNavBar';
import AmbientBlobs from '../common/AmbientBlobs';

export default function AuthenticatedLayout() {
  return (
    <div className="min-h-screen text-on-surface antialiased">
      <AmbientBlobs />
      <TopNavBar />
      <SideNavBar />
      <main className="md:ml-28 pt-28 px-6 md:px-8 pb-24 max-w-7xl mx-auto">
        <Outlet />
      </main>
      <BottomNavBar />
    </div>
  );
}
