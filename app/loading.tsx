import React from 'react';

export default function Loading() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'var(--color-deep-forest)',
        color: 'var(--color-wheat)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}
      role="status"
      aria-label="Loading creative assets"
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.8rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          marginBottom: '16px'
        }}
      >
        VANGUARD
      </div>
      <div
        style={{
          width: '64px',
          height: '2px',
          backgroundColor: 'rgba(240, 191, 73, 0.3)',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 'var(--radius-pill)'
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: '50%',
            backgroundColor: 'var(--color-wheat)',
            animation: 'pulse 1.2s infinite ease-in-out'
          }}
        />
      </div>
    </div>
  );
}
