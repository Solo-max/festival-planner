jest.mock('../src/models/Event', () => ({
  findAll: jest.fn(),
  findByPk: jest.fn(),
  create: jest.fn()
}));

const request = require('supertest');
const Event = require('../src/models/Event');
const app = require('../src/app');

const sample = {
  id: 1,
  title: 'Открытие фестиваля',
  location: 'Главная сцена',
  date: '2026-07-10',
  startTime: '10:00',
  endTime: '11:00',
  category: 'Музыка',
  update: jest.fn(),
  destroy: jest.fn()
};

beforeEach(() => jest.clearAllMocks());

describe('Events API', () => {
  test('GET /api/events возвращает список', async () => {
    Event.findAll.mockResolvedValue([sample]);
    const response = await request(app).get('/api/events');
    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
  });

  test('POST /api/events создаёт мероприятие', async () => {
    Event.create.mockResolvedValue(sample);
    const response = await request(app).post('/api/events').send({
      title: 'Открытие фестиваля',
      location: 'Главная сцена',
      date: '2026-07-10',
      startTime: '10:00',
      endTime: '11:00',
      category: 'Музыка'
    });
    expect(response.status).toBe(201);
    expect(Event.create).toHaveBeenCalled();
  });

  test('POST /api/events отклоняет неполные данные', async () => {
    const response = await request(app).post('/api/events').send({ title: 'Тест' });
    expect(response.status).toBe(400);
  });

  test('GET /api/events/:id возвращает 404 для отсутствующего события', async () => {
    Event.findByPk.mockResolvedValue(null);
    const response = await request(app).get('/api/events/999');
    expect(response.status).toBe(404);
  });

  test('DELETE /api/events/:id удаляет мероприятие', async () => {
    Event.findByPk.mockResolvedValue(sample);
    const response = await request(app).delete('/api/events/1');
    expect(response.status).toBe(200);
    expect(sample.destroy).toHaveBeenCalled();
  });
});
