const isRequiredString = (value) => typeof value === "string" && value.trim().length > 0;
const isPositiveNumber = (value) => Number.isFinite(Number(value)) && Number(value) > 0;

module.exports = {
  isRequiredString,
  isPositiveNumber,
};
