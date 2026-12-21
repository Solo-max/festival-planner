const { Sequelize } = require("sequelize");

// Значения по умолчанию совпадают с образом БД (database/Dockerfile),
// поэтому контейнер запускается без передачи переменных окружения.
const sequelize = new Sequelize(
    process.env.DB_NAME || "festival_db",
    process.env.DB_USER || "postgres",
    process.env.DB_PASSWORD || "postgres",
    {
        host: process.env.DB_HOST || "festival-db",
        port: Number(process.env.DB_PORT) || 5432,
        dialect: "postgres",
        logging: false,
    },
);

module.exports = sequelize;
