const parseId = (value) => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const isValidEmail = (email) => typeof email === 'string' && /^\S+@\S+\.\S+$/.test(email);

const isValidPassword = (password) => typeof password === 'string' && password.length >= 6;

module.exports = { parseId, isValidEmail, isValidPassword };
