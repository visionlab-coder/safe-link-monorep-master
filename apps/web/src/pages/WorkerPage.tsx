import React from 'react';
import { Link } from 'react-router-dom';
import MobileLayout from '../components/MobileLayout';

export default function WorkerPage() {
  const btnStyle: React.CSSProperties = {
    display: "inline-block",
    padding: "10px 14px",
    borderRadius: 12,
    border: "1px solid #ddd",
    textDecoration: "none",
    color: "#111",
    fontWeight: 800,
  };

  return (
    <MobileLayout>
    <main style={{ padding: 24, paddingBottom: 100 }}>
      <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>근로자 화면</h1>
      <p style={{ color: "#666", marginTop: '8px', marginBottom: '24px' }}>
        다음 단계에서 “수신 메시지/음성 재생/전자서명/가로·세로 전환/큰 글씨”를 붙입니다.
      </p>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
        <Link to="/worker-feed" style={btnStyle}>오늘 TBM 확인</Link>
        <Link to="/real-time-chat" style={btnStyle}>관리자와 1:1</Link>
        <Link to="/design-hub" style={btnStyle}>용어사전</Link>
      </div>
    </main>
    </MobileLayout>
  );
}
