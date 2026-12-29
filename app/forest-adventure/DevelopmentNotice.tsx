const message = "森林探索冒險開發測試中，第零至第七關已開放體驗，後續關卡陸續設計，敬請耐心等候。";

export default function DevelopmentNotice() {
  return (
    <aside className="forest-notice mb-4" aria-label="遊戲開發公告">
      <style>{`
        .forest-notice {
          display: flex; align-items: center; gap: 8px;
          min-height: 32px; min-width: 0; overflow: hidden;
          border-radius: 10px; padding: 5px 9px;
          background: #fff3cf; border: 1px solid #e3c278;
          color: #664b28; font-size: 12px; line-height: 1.5;
        }
        .forest-notice-viewport { min-width: 0; flex: 1; overflow: hidden; }
        .forest-notice-track {
          display: flex; width: max-content;
          animation: forest-notice-scroll 22s linear infinite;
        }
        .forest-notice-copy { flex: 0 0 auto; white-space: nowrap; padding-inline-end: 32px; }
        .forest-notice:hover .forest-notice-track,
        .forest-notice:focus-within .forest-notice-track,
        .forest-notice-toggle:checked ~ .forest-notice-viewport .forest-notice-track {
          animation-play-state: paused;
        }
        .forest-notice-control {
          display: grid; place-items: center; flex-shrink: 0;
          width: 24px; height: 24px; border-radius: 6px;
          background: #f0dfae; cursor: pointer;
        }
        .forest-notice-control .resume { display: none; }
        .forest-notice-toggle:checked + .forest-notice-control .pause { display: none; }
        .forest-notice-toggle:checked + .forest-notice-control .resume { display: inline; }
        .forest-notice-toggle:focus-visible + .forest-notice-control {
          outline: 2px solid #664b28; outline-offset: 2px;
        }
        @keyframes forest-notice-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .forest-notice-control, .forest-notice-toggle { display: none; }
          .forest-notice-track { animation: none; width: auto; display: block; }
          .forest-notice-copy { white-space: normal; padding: 0; }
          .forest-notice-copy + .forest-notice-copy { display: none; }
        }
      `}</style>
      <span className="sr-only">{message}</span>
      <input type="checkbox" id="forest-notice-pause" className="forest-notice-toggle sr-only" aria-label="暫停公告跑馬燈" />
      <label className="forest-notice-control" htmlFor="forest-notice-pause" title="暫停或繼續公告跑馬燈" aria-hidden="true">
        <span className="pause">Ⅱ</span><span className="resume">▶</span>
      </label>
      <div className="forest-notice-viewport" aria-hidden="true">
        <div className="forest-notice-track">
          <span className="forest-notice-copy">📢 {message}</span>
          <span className="forest-notice-copy">📢 {message}</span>
        </div>
      </div>
    </aside>
  );
}
