import React, { useState } from 'react';

const initialState = { name: '', date: '', time: '', guests: 2, occasion: 'Birthday' };

export default function BookingForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const times = ['17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.date) e.date = 'Date is required';
    if (!form.time) e.time = 'Time is required';
    const g = Number(form.guests);
    if (!Number.isInteger(g) || g < 1 || g > 10) e.guests = 'Guests must be 1–10';
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length === 0) {
      setSubmitted(true);
      console.log('Booking submitted:', form);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Table booking form">
      <div className="grid">
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" value={form.name}
            onChange={handleChange} aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined} />
          {errors.name && <div id="name-error" className="error" role="alert">{errors.name}</div>}
        </div>

        <div>
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" value={form.date}
            onChange={handleChange} aria-invalid={!!errors.date}
            aria-describedby={errors.date ? 'date-error' : undefined} />
          {errors.date && <div id="date-error" className="error" role="alert">{errors.date}</div>}
        </div>

        <div>
          <label htmlFor="time">Time</label>
          <select id="time" name="time" value={form.time}
            onChange={handleChange} aria-invalid={!!errors.time}
            aria-describedby={errors.time ? 'time-error' : undefined}>
            <option value="">Select a time</option>
            {times.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.time && <div id="time-error" className="error" role="alert">{errors.time}</div>}
        </div>

        <div>
          <label htmlFor="guests">Guests</label>
          <input id="guests" name="guests" type="number" min="1" max="10" value={form.guests}
            onChange={handleChange} aria-invalid={!!errors.guests}
            aria-describedby={errors.guests ? 'guests-error' : undefined} />
          {errors.guests && <div id="guests-error" className="error" role="alert">{errors.guests}</div>}
        </div>

        <div>
          <label htmlFor="occasion">Occasion</label>
          <select id="occasion" name="occasion" value={form.occasion} onChange={handleChange}>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <button type="submit">Reserve</button>

      {submitted && (
        <p role="status" aria-live="polite" style={{ marginTop: '1rem' }}>
          🎉 Booking submitted! We look forward to serving you.
        </p>
      )}
    </form>
  );
}
