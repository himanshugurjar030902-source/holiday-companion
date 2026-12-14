import React, { useEffect, useRef, useState } from "react";
import "./RoadJourney.css";

function RoadJourney() {
  const roadRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = () => {
      const road = roadRef.current;
      if (!road) return;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        maxScroll > 0
          ? Math.min(window.scrollY / maxScroll, 1)
          : 0;

      const point = road.getPointAtLength(
        road.getTotalLength() * progress
      );

      setPosition({ x: point.x, y: point.y });
    };

    window.addEventListener("scroll", updatePosition);
    updatePosition();

    return () => window.removeEventListener("scroll", updatePosition);
  }, []);

  return (
    <section className="road-journey">
      <div className="journey-title">
        <span>EXPLORE THE WORLD</span>
        <h2>Your Next Adventure Awaits</h2>
        <p>Every journey begins with a beautiful destination.</p>
      </div>

      <div className="journey-landscape">
        <div className="mountain mountain-back"></div>
        <div className="mountain mountain-front"></div>

        <div className="journey-sun"></div>

        <div className="journey-destination destination-a">
          <span>📍</span>
          <h3>Mountains</h3>
        </div>

        <div className="journey-destination destination-b">
          <span>📍</span>
          <h3>Beach</h3>
        </div>

        <div className="journey-destination destination-c">
          <span>📍</span>
          <h3>Adventure</h3>
        </div>

        <svg
          className="journey-route"
          viewBox="0 0 1000 450"
          preserveAspectRatio="none"
        >
          <path
            ref={roadRef}
            id="travelPath"
            d="M 0 350 C 180 350, 150 120, 370 180 S 650 390, 760 210 S 900 100, 1000 80"
            fill="none"
            stroke="#334155"
            strokeWidth="55"
            strokeLinecap="round"
          />

          <path
            d="M 0 350 C 180 350, 150 120, 370 180 S 650 390, 760 210 S 900 100, 1000 80"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeDasharray="15 18"
          />

          <g
            transform={`translate(${position.x}, ${position.y})`}
            className="travel-van"
          >
            <text textAnchor="middle" dominantBaseline="middle" fontSize="42">
              🚐
            </text>
          </g>
        </svg>
      </div>
    </section>
  );
}

export default RoadJourney;