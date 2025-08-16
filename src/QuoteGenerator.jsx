import { useState, useEffect } from "react";
import "./App.css";

export default function QuoteGenerator() {
  // 1. Prepare quotes
  const quotes = [
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Do something today that your future self will thank you for.",
    "Dream big and dare to fail.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Don’t watch the clock; do what it does. Keep going."
  ];

  // 2. Track current quote index
  const [currentIndex, setCurrentIndex] = useState(0);

  // 3. Show first quote automatically when component loads
  useEffect(() => {
    setCurrentIndex(0);
  }, []);

  // 4. Function to show a random quote (not same as previous)
  function handleNewQuote() {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * quotes.length);
    } while (newIndex === currentIndex); // avoid repeat

    setCurrentIndex(newIndex);
  }

  return (
    <div className="quote-container">
      <h1>Quote Generator</h1>
      <p className="quote">"{quotes[currentIndex]}"</p>
      <p className="count">Total Quotes: {quotes.length}</p>
      <button onClick={handleNewQuote}>New Quote</button>
    </div>
  );
}
