function validateEvent(data) {
  const required = ['title', 'location', 'date', 'startTime', 'endTime', 'category'];
  const missing = required.filter((field) =>
    data[field] === undefined || data[field] === null || String(data[field]).trim() === ''
  );

  if (missing.length) {
    return `Не заполнены обязательные поля: ${missing.join(', ')}`;
  }

  if (data.startTime >= data.endTime) {
    return 'Время окончания должно быть позже времени начала';
  }

  return null;
}

module.exports = { validateEvent };
