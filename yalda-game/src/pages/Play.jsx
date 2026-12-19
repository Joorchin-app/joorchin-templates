import { useState } from 'react';
import { Link } from 'react-router-dom';
import YaldaGame from '@/game/YaldaGame.jsx';
import { percentLabel } from '@/game/format.js';
import '@/game/yalda.css';

export default function Play() {
  const [runKey, setRunKey] = useState(0);
  const [bestPercent, setBestPercent] = useState(0);

  const recordRun = (summary) => {
    setBestPercent((previous) => Math.max(previous, summary.runRewardPercent));
  };

  return (
    <main className="yl-page" dir="rtl">
      <div className="yl-wrap">
        <p className="yl-banner-preview" role="note">
          حالت پیش‌نمایش. بهترین تخفیف فقط تا بستن این صفحه نگه داشته می‌شود و کدی صادر نمی‌شود.
        </p>
        <YaldaGame
          key={runKey}
          priorBestPercent={bestPercent}
          onFinish={recordRun}
          onRetry={() => setRunKey((value) => value + 1)}
        />
        <p className="yl-terms" style={{ marginTop: 12 }}>
          بهترین تخفیف فعلی: {percentLabel(bestPercent)} · <Link to="/">برگشت به صفحهٔ اصلی</Link>
        </p>
      </div>
    </main>
  );
}
