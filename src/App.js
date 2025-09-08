import React from 'react';
import BookingForm from './BookingForm';

export default function App(){
  return (
    <main>
      <header aria-label="Little Lemon header">
        <h1 aria-label="Little Lemon">🍋 Little Lemon</h1>
        <nav aria-label="Primary">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#book">Book</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section className="banner" role="region" aria-label="Promotional banner">
        <h2>Reserve your table today</h2>
        <p>Fresh Mediterranean flavors, served with love.</p>
      </section>

      <section id="book" className="form-card" aria-labelledby="booking-title">
        <h2 id="booking-title">Book a Table</h2>
        <BookingForm />
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} Little Lemon Restaurant</p>
      </footer>
    </main>
  )
}
