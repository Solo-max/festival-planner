const express = require('express');
const Event = require('../models/Event');
const { validateEvent } = require('../utils/validation');

const router = express.Router();

// GET /api/events — список мероприятий, отсортированный по дате и времени
router.get('/', async (req, res) => {
  try {
    const events = await Event.findAll({
      order: [['date', 'ASC'], ['startTime', 'ASC']]
    });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Не удалось получить мероприятия' });
  }
});

// GET /api/events/:id — одно мероприятие
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ error: 'Мероприятие не найдено' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: 'Не удалось получить мероприятие' });
  }
});

// POST /api/events — создание
router.post('/', async (req, res) => {
  const validationError = validateEvent(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: 'Не удалось создать мероприятие' });
  }
});

// PUT /api/events/:id — редактирование
router.put('/:id', async (req, res) => {
  const validationError = validateEvent(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ error: 'Мероприятие не найдено' });
    await event.update(req.body);
    res.json(event);
  } catch (error) {
    res.status(400).json({ error: 'Не удалось обновить мероприятие' });
  }
});

// DELETE /api/events/:id — удаление
router.delete('/:id', async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) return res.status(404).json({ error: 'Мероприятие не найдено' });
    await event.destroy();
    res.json({ message: 'Мероприятие удалено' });
  } catch (error) {
    res.status(500).json({ error: 'Не удалось удалить мероприятие' });
  }
});

module.exports = router;
