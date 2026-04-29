const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "OrderItem",
  tableName: "orderItems",

  columns: {
    id: { type: Number, primary: true, generated: true },
    price: { type: Number, nullable: false },
    quantity: { type: Number, nullable: false },
    amount: { type: Number, nullable: false },
  },
  relations: {
    order: {
      type: "many-to-one",
      target: "Order",
      joinColumn: { name: "order_id" },
      nullable: false,
    },
    product: {
      type: "many-to-one",
      target: "Product",
      joinColumn: { name: "product_id" },
      nullable: false,
    },
  },
  indices: [
    {
      name: "unique_order_product",
      columns: ["order", "product"],
      unique: true,
    },
  ],
});
