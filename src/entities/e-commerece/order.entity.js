const { EntitySchema } = require("typeorm");
const { statusEnum } = require("../../constant");

module.exports = new EntitySchema({
  name: "Order",
  tableName: "orders",

  columns: {
    id: { type: Number, primary: true, generated: true },
    total: { type: Number, nullable: false },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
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
      joinColumn: { name: "customerId" },
      nullable: false,
    },
    items: {
      type: "one-to-many",
      target: "OrderItem",
      inverseSide: "order",
      cascade: true,
    },
    payment: {
      type: "one-to-many",
      target: "Payment",
      inverseSide: "order",
    },
  },
  indices: [
    {
      name: "idxOrderCustomer",
      columns: ["customer"],
    },
  ],
});
