const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "SubCategory",
  tableName: "subCategories",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    category: {
      type: "many-to-one",
      target: "Category",
      joinColumn: { name: "categoryId" },
      nullable: false,
    },
    products: {
      type: "one-to-many",
      target: "Product",
      inverseSide: "subCategory",
    },
  },
  uniques: [
    {
      name: "UniqueCategorySubCategory",
      columns: ["category", "name"],
    },
  ],
});
