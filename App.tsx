import React from 'react';
import Header from './components/Header';
import ProfileSection from './components/ProfileSection';
import ContentGallery from './components/ContentGallery';

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <div className="max-w-3xl mx-auto bg-neutral-950 shadow-lg">
        <Header />
        <main>
          <ProfileSection />
          <ContentGallery />
        </main>
      </div>
    </div>
  );
};

export default App;