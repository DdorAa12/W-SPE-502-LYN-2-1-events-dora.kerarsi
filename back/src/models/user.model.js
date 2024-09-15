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
  },
  picture: {
    type: String,
  }
}, {
  timestamps: true 
});

const UserModel = mongoose.model('users', userSchema);

module.exports = UserModel;

