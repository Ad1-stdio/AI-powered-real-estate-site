import { Star } from './Icons';
import { SearchInputBox } from './SearchInputBox';

export const HeroContent = () => {
  return (
    <div className="hero-section">
      <div className="badge">
        <div className="badge-dark">
          <Star />
          New
        </div>
        <span className="badge-text">Discover your dream home</span>
      </div>

      <h1 className="hero-title">
        Find Properties Quickly
      </h1>

      <p className="hero-subtitle">
        Describe your ideal neighborhood and get personalized property matches right away. Buy smarter and find homes effortlessly.
      </p>

      <SearchInputBox />
    </div>
  );
};
