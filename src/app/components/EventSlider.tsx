"use client";
import { useState } from "react";
import "./eventSlider.css";

const cards = [
  {
    id: 1,
    title: "Pet Love",
    time: "23:59 - 00:00",
    guests: "24 guests",
    location: "Indore, Madhya Pradesh, IN",
    image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8",
  },
  {
    id: 2,
    title: "Yoga Event",
    time: "10:00 - 12:00",
    guests: "18 guests",
    location: "Delhi, IN",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
  },
  {
    id: 3,
    title: "Music Night",
    time: "19:00 - 22:00",
    guests: "40 guests",
    location: "Mumbai, IN",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  },
  {
    id: 4,
    title: "Tech Conference",
    time: "09:00 - 17:00",
    guests: "150 guests",
    location: "Bangalore, Karnataka, IN",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  },
  {
    id: 5,
    title: "Art Workshop",
    time: "14:30 - 16:30",
    guests: "12 guests",
    location: "Jaipur, Rajasthan, IN",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b",
  },
];

export default function CardSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotate, setRotate] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % cards.length);
    setRotate((r) => r + 360);
  };

  return (
    <div className="slider-wrapper">
      <div className="slider">
        {cards.map((card, index) => {
          const position = (index - activeIndex + cards.length) % cards.length;

          if (position > 2) return null;

          return (
            <div
              key={card.id}
              className="card"
              style={{
                transform: `
                  translateY(${position * 18}px)
                  scale(${1 - position * 0.05})
                `,
                zIndex: 10 - position,
                opacity: 1,
              }}
            >
              <img src={card.image} alt={card.title} />
              <div className="card-content">
                <span className="tag">{card.title}</span>
                <h3>Show event updated</h3>
                <p>🕒 {card.time}</p>
                <p>👥 {card.guests}</p>
                <p>📍 {card.location}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Arrow Button */}
      <button
        className="arrow-btn"
        onClick={nextSlide}
        style={{
          transform: `rotate(${rotate}deg)`,
        }}
      >
        →
      </button>
    </div>
  );
}
