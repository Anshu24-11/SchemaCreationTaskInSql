const { DataSource } = require("typeorm");

const AppDataSource = new DataSource({
  type: "mysql", // or postgres
  host: "localhost",
  port: 3306,
  username: "root",
  password: "",
  database: "schema_task",

  entities: ["src/entities/multi-tenant-platform/*.js"],
  synchronize: true,
});

module.exports = AppDataSource;
