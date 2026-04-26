import { VideoBackground } from './components/VideoBackground';
import { Navigation } from './components/Navigation';
import { HeroContent } from './components/HeroContent';

function App() {
  return (
    <div className="app-container">
      <VideoBackground />
      <div className="content-wrapper">
        <Navigation />
        <HeroContent />
      </div>
    </div>
  );
}

export default App;
