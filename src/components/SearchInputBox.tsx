import { useState } from 'react';
import { ArrowUp, Sparkles, Paperclip, Mic, Search as SearchIcon } from './Icons';

export const SearchInputBox = () => {
  const [query, setQuery] = useState('');

  return (
    <div className="search-container">
      {/* Top Row */}
      <div className="search-header">
        <div className="credit-info">
          <span>60/450 credits</span>
          <button className="btn-upgrade">Upgrade</button>
        </div>
        <div className="ai-info">
          <Sparkles />
          <span>Powered by GPT-4o</span>
        </div>
      </div>

      {/* Main Input Area */}
      <div className="search-main-wrapper">
        <div className="search-input-top">
          <textarea 
            className="search-input"
            placeholder="Ask anything..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            maxLength={3000}
          />
          <button className="btn-submit">
            <ArrowUp />
          </button>
        </div>

        {/* Bottom Row */}
        <div className="search-footer">
          <div className="action-buttons">
            <button className="btn-action">
              <Paperclip />
              Attach
            </button>
            <button className="btn-action">
              <Mic />
              Voice
            </button>
            <button className="btn-action">
              <SearchIcon />
              Prompts
            </button>
          </div>
          <div className="char-counter">
            {query.length.toLocaleString()}/3,000
          </div>
        </div>
      </div>
    </div>
  );
};
