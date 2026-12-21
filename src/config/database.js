const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("festival_db", "postgres", "postgres", {
    host: "festival-db",
    port: 5432,
    dialect: "postgres",
    logging: false,
});

module.exports = sequelize;
