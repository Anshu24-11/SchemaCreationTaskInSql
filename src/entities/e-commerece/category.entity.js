const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Category",
  tableName: "categories",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false, unique: true },
  },
});
