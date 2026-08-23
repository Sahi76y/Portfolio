import React from 'react';

export default function AmbientLeaves() {
  const leaves = [
    { id: 1, left: '4%', delay: '0s', duration: '18s', size: 16, rotate: '15deg' },
    { id: 2, left: '18%', delay: '4s', duration: '22s', size: 13, rotate: '-25deg' },
    { id: 3, left: '38%', delay: '8s', duration: '19s', size: 18, rotate: '45deg' },
    { id: 4, left: '62%', delay: '2s', duration: '24s', size: 14, rotate: '10deg' },
    { id: 5, left: '82%', delay: '11s', duration: '21s', size: 17, rotate: '-35deg' },
    { id: 6, left: '94%', delay: '6s', duration: '26s', size: 12, rotate: '30deg' },
  ];

  return (
    <div className="ambient-leaves-container" aria-hidden="true">
      {/* Drifting Clouds in Sky */}
      <div className="ambient-cloud" style={{ top: '8%', width: '380px', height: '140px', animationDuration: '110s' }}></div>
      <div className="ambient-cloud" style={{ top: '22%', width: '480px', height: '180px', animationDelay: '-40s', animationDuration: '140s' }}></div>
      <div className="ambient-cloud" style={{ top: '65%', width: '420px', height: '160px', animationDelay: '-75s', animationDuration: '125s' }}></div>

      {/* Floating Foliage */}
      {leaves.map((leaf) => (
        <svg
          key={leaf.id}
          className="floating-leaf"
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
            width: `${leaf.size}px`,
            height: `${leaf.size}px`,
            transform: `rotate(${leaf.rotate})`,
          }}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-10 4s-4 4-4 4" />
        </svg>
      ))}
    </div>
  );
}
