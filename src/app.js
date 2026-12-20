const express = require("express");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const eventsRouter = require("./routes/events");

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

app.get("/", (req, res) => {
    res.json({ message: "Festival Planner API", docs: "/api-docs" });
});

app.use("/api/events", eventsRouter);

const openapiDocument = YAML.load(`${__dirname}/../docs/openapi.yaml`);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));

app.use((req, res) => res.status(404).json({ error: "Маршрут не найден" }));

module.exports = app;
