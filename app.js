const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
console.log('MONGOs_URI:', process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true 
})
.then(() => console.log('MongoDB Connected'))
.catch((err) => console.error(err));

// Routes
const notesRoutes = require('./routes/notes');
app.use('/notes', notesRoutes);

app.get('/', (req, res) => {
  res.send('Notes Manager Backend Running!');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
