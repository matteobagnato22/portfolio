import { tickerItems } from '../data/texts';

export function CodeTicker() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <div id="code-ticker">
      <div className="ticker-track">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="ticker-item"
            dangerouslySetInnerHTML={{ __html: item }}
          />
        ))}
      </div>
    </div>
  );
}
