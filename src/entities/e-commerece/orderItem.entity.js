const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "OrderItem",
  tableName: "orderItems",

  columns: {
    id: { type: Number, primary: true, generated: true },
    price: { type: Number, nullable: false },
    quantity: { type: Number, nullable: false },
    amount: { type: Number, nullable: false },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    order: {
      type: "many-to-one",
      target: "Order",
      joinColumn: { name: "orderId" },
      nullable: false,
    },
    product: {
      type: "many-to-one",
      target: "Product",
      joinColumn: { name: "productId" },
      nullable: false,
    },
  },
  indices: [
    {
      name: "uniqueOrderProduct",
      columns: ["order", "product"],
      unique: true,
    },
  ],
});
