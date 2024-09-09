const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  email: {
    type: String,
    required: true
  },
  given_name: {
    type: String,
    required: true
  },
  family_name: {
    type: String,
    required: true
  },
  picture: {
    type: String,
    required: true
  }
}, {
  timestamps: true 
});

const User = mongoose.model('users', userSchema);

module.exports = User;

