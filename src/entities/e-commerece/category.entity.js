const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Category",
  tableName: "categories",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false, unique: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    subCategories: {
      type: "one-to-many",
      target: "SubCategory",
      inverseSide: "category",
    },
    products: {
      type: "one-to-many",
      target: "Product",
      inverseSide: "category",
    },
  },
});
