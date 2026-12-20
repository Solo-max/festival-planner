const { validateEvent } = require('../src/utils/validation');

const validEvent = {
  title: 'Открытие фестиваля',
  location: 'Главная сцена',
  date: '2026-07-10',
  startTime: '10:00',
  endTime: '11:00',
  category: 'Музыка'
};

describe('validateEvent', () => {
  test('принимает корректное мероприятие', () => {
    expect(validateEvent(validEvent)).toBeNull();
  });

  test('проверяет обязательные поля', () => {
    expect(validateEvent({ title: 'Тест' })).toMatch(/Не заполнены обязательные поля/);
  });

  test('проверяет время начала и окончания', () => {
    expect(validateEvent({ ...validEvent, startTime: '12:00', endTime: '11:00' }))
      .toBe('Время окончания должно быть позже времени начала');
  });
});
