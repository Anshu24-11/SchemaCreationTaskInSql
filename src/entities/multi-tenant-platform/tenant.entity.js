const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Tenant",
  tableName: "tenants",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
  },
});
