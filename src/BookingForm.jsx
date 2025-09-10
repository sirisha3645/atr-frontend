
import React, { useState } from 'react';
import './BookingForm.css';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    pickup: '',
    drop: '',
    date: '',
    time: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, pickup, drop, date, time } = formData;

    if (!name || !pickup || !drop || !date || !time) {
      alert("Please fill in all fields.");
      return;
    }

    if (pickup === drop) {
      alert("Pickup and drop locations must be different.");
      return;
    }

    const selectedDate = new Date(`${date}T${time}`);
    const now = new Date();
    if (selectedDate < now) {
      alert("Please choose a future date and time.");
      return;
    }

    fetch('http://localhost:5000/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(res => res.json())
      .then(data => {
        console.log("Server response:", data);
        toast.success(data.message);
        setIsSubmitted(true);

        // Navigate to AvailablePage with form data
        navigate('/available', { state: formData });

        setFormData({
          name: '',
          pickup: '',
          drop: '',
          date: '',
          time: ''
        });
      })
      .catch(err => {
        console.error("Error submitting booking:", err);
        toast.error("Failed to submit booking");
      });
  };

  return (
    <div className="booking-form">
      <h2>Auto Booking Form</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Pickup Location:
          <input
            type="text"
            name="pickup"
            value={formData.pickup}
            onChange={handleChange}
          />
        </label>

        <label>
          Drop Location:
          <input
            type="text"
            name="drop"
            value={formData.drop}
            onChange={handleChange}
          />
        </label>

        <label>
          Date:
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </label>

        <label>
          Time:
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />
        </label>

        <button type="submit">Book Now</button>
      </form>

      <button
        className="view-button"
        onClick={() => navigate('/available')}
        style={{ marginTop: '1rem' }}
      >
        View Available Autos
      </button>

      {isSubmitted && (
        <p style={{ color: 'green', textAlign: 'center', marginTop: '1rem' }}>
          Booking confirmed!
        </p>
      )}
    </div>
  );
}

export default BookingForm;


