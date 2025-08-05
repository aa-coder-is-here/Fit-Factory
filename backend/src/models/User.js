import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const arrayLimit = (val) => Array.isArray(val) && val.length <= 2;

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  primaryGoal: {
    type: String,
    enum: ['lose', 'maintain', 'gain'],
    required: [true, 'Primary goal is required'],
  },
  secondaryGoal: {
    type: [String],
    enum: ['gain_muscle', 'modify_diet', 'manage_stress', 'increase_step_count'],
    validate: {
      validator: arrayLimit,
      message: '{PATH} must be less than or equal to 2',
    },
    required: [true, 'Secondary goal is required'],
  },
  reasonToJoin: {
    type: [String],
    default: [],
  },
  resultWant: {
    type: [String],
    default: [],
  },
  activityLevel: {
    type: String,
    enum: ['not_very_active', 'lightly_active', 'active', 'very_active'],
    required: [true, 'Activity Level is required'],
  },
  gender: {
    type: String,
    enum: ['male', 'female'],
    required: [true, 'Gender is required'],
  },
  dob: {
    type: Date,
    required: [true, 'Date of birth is required'],
  },
  country: {
    type: String,
    default: 'Pakistan',
    required: [true, 'Country is required'],
  },
  height: {
    type: Number,
    required: [true, 'Height is required'],
  },
  weight: {
    type: Number,
    required: [true, 'Weight is required'],
  },
  weeklyGoal: {
    type: String,
    default: '',
  },
  email: {
    type: String,
    unique: true,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    index: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false, // Do not return password by default
  },
  username: {
    type: String,
    unique: true,
    required: [true, 'Username is required'],
    trim: true,
    lowercase: true,
    index: true,
  },
}, {
  timestamps: true,
});

/**
 * Pre-save hook to hash password if modified
 */
userSchema.pre('save', async function (next) {
  try {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  try {
    return await bcrypt.compare(enteredPassword, this.password);
  } catch (error) {
    throw new Error('Error comparing password');
  }
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  
  delete obj.password;
  return obj;
};

const User = mongoose.model('User', userSchema);
export default User;