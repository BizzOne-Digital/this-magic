import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import MobileCTABar from '../components/MobileCTABar';
import { initAnalytics, trackPageView } from '../utils/analytics';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { usePublicData } from '../context/PublicDataContext';

const MainLayout = () => {
  const { content } = usePublicData();
  const { pathname } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col pb-14 lg:pb-0">
      <Header logoUrl={content?.logo?.imageUrl} />
      <main className="flex-1">
        <Outlet context={{ content }} />
      </main>
      <Footer content={content} />
      <MobileCTABar />
    </div>
  );
};

export default MainLayout;
