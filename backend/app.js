const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '../frontend')));

const rooms = [
  { id: 'room101', name: 'Room 101 - Small Study Room', available: true },
  { id: 'room102', name: 'Room 102 - Collaboration Hub', available: true },
  { id: 'room201', name: 'Room 201 - Conference Room A', available: true },
  { id: 'room202', name: 'Room 202 - Conference Room B', available: true },
  { id: 'room301', name: 'Room 301 - Large Auditorium Space', available: true }
];

const bookings = [];

app.get('/api/rooms', (req, res) => {
  res.json({ rooms, bookings });
});


app.post('/api/bookings', (req, res) => {
  const { name, email, room, date } = req.body;

  if (!name || !email || !room || !date) {
    return res.status(400).json({ error: 'All fields (name, email, room, date) are required.' });
  }

  const selectedRoom = rooms.find((r) => r.id === room);
  if (!selectedRoom) {
    return res.status(404).json({ error: 'Selected room does not exist.' });
  }

  const alreadyBooked = bookings.some((b) => b.room === room && b.date === date);
  if (alreadyBooked) {
    return res.status(409).json({ error: `${selectedRoom.name} is already booked on ${date}.` });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    email,
    room,
    roomName: selectedRoom.name,
    date
  };

  bookings.push(newBooking);
  res.status(201).json({ message: 'Room booked successfully!', booking: newBooking });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

