import type { ReactNode } from 'react';

export default function TopBar({ title, sub, children }: { title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
  return (
    <header className="topbar">
      <a className="home-btn" href="#/" aria-label="Home">⌂</a>
      <div className="topbar-t">
        <div className="topbar-title">{title}</div>
        {sub && <div className="topbar-sub">{sub}</div>}
      </div>
      <img className="topbar-logo" src="./fp_aviation_logo.svg" alt="FP Aviation" />
      <div className="topbar-x">{children}</div>
    </header>
  );
}
