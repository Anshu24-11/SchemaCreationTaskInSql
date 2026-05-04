const { EntitySchema } = require("typeorm");
const { statusEnum } = require("../../constant");

module.exports = new EntitySchema({
  name: "Order",
  tableName: "orders",

  columns: {
    id: { type: Number, primary: true, generated: true },
    total: { type: Number, nullable: false },
    createdAt: { type: "timestamp", createDate: true },
    updatedAr: { type: "timestamp", updateDate: true },
    status: {
      type: "enum",
      enum: Object.values(statusEnum),
      default: statusEnum.PLACED,
    },
  },
  relations: {
    customer: {
      type: "many-to-one",
      target: "Customer",
      joinColumn: { name: "customer_id" },
      nullable: false,
    },
    items: {
      type: "one-to-many",
      target: "OrderItem",
      inverseSide: "order",
      cascade: true,
    },
  },
  indices: [
    {
      name: "idx_order_customer",
      columns: ["customer"],
    },
  ],
});
