export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('uk-UA');
};

export const formatPrice = (price) => {
  return `$${price.toLocaleString()}`;
};

export const formatDimensions = (dimensions) => {
  return dimensions || 'Не вказано';
};