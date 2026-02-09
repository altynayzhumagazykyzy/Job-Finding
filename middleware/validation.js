const Joi = require('joi');

// Register validation schema
const registerSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  fullName: Joi.string().optional(),
  phone: Joi.string().optional(),
  location: Joi.string().optional()
});

// Login validation schema
const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

// User profile update validation schema
const updateProfileSchema = Joi.object({
  username: Joi.string().min(3).max(30).optional(),
  fullName: Joi.string().optional(),
  phone: Joi.string().optional(),
  location: Joi.string().optional(),
  resume: Joi.string().optional(),
  skills: Joi.array().items(Joi.string()).optional()
});

// Job validation schema
const jobSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  company: Joi.string().required(),
  location: Joi.string().required(),
  salary: Joi.string().optional(),
  jobType: Joi.string().valid('Full-time', 'Part-time', 'Contract', 'Internship', 'Remote').optional(),
  requirements: Joi.array().items(Joi.string()).optional(),
  benefits: Joi.array().items(Joi.string()).optional(),
  status: Joi.string().valid('Open', 'Closed').optional()
});

// Validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    next();
  };
};

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  updateProfileSchema,
  jobSchema
};
