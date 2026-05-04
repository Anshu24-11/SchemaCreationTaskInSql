const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Product",
  tableName: "products",

  columns: {
    id: { type: Number, primary: true, generated: true },
    price: { type: Number, nullable: false },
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
    subCategory: {
      type: "many-to-one",
      target: "SubCategory",
      joinColumn: { name: "subCategoryId" },
      nullable: true,
    },
    orderItem: {
      type: "one-to-many",
      target: "OrderItem",
      inverseSide: "product",
    },
  },
  indices: [
    {
      name: "idxCategory",
      columns: ["category"],
    },
    {
      name: "idxSubcategory",
      columns: ["subCategory"],
    },
  ],
});
