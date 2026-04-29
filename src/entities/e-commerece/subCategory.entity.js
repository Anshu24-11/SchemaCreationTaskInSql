const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "SubCategory",
  tableName: "subCategories",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false, unique: true },
  },
  relations: {
    category: {
      type: "many-to-one",
      target: "Category",
      joinColumn: { name: "category_id" },
      nullable: false,
    },
  },
});
