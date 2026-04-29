const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Product",
  tableName: "products",

  columns: {
    id: { type: Number, primary: true, generated: true },
    price: { type: Number, nullable: false },
    name: { type: String, nullable: false },
  },
  relations: {
    category: {
      type: "many-to-one",
      target: "Category",
      joinColumn: { name: "category_id" },
      nullable: false,
    },
    subCategory: {
      type: "many-to-one",
      target: "SubCategory",
      joinColumn: { name: "subCategory_id" },
      nullable: true,
    },
  },
  indices: [
    {
      name: "idx_category",
      columns: ["category"],
    },
    {
      name: "idx_subcategory",
      columns: ["subCategory"],
    },
  ],
});
