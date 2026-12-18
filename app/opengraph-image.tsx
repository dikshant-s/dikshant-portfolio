import { ImageResponse } from 'next/og';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#090d16',
        color: '#edf3ff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ color: '#78e5c4', fontSize: 28, letterSpacing: 5 }}>
        BACKEND ENGINEER
      </div>
      <div style={{ fontSize: 92, fontWeight: 800, marginTop: 25 }}>
        Dikshant Singh
      </div>
      <div style={{ fontSize: 35, color: '#a0aec5', marginTop: 25 }}>
        Java · Spring Boot · Microservices · Kafka
      </div>
    </div>,
    size,
  );
}
