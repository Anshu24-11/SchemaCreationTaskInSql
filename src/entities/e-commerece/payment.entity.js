const { EntitySchema } = require("typeorm");
const { paymentMethods, paymentStatus } = require("../../constant");

module.exports = new EntitySchema({
  name: "Payment",
  tableName: "payments",

  columns: {
    id: { type: Number, primary: true, generated: true },
    method: {
      type: "enum",
      enum: Object.values(paymentMethods),
      default: paymentMethods.CASHONDELIVERY,
    },
    status: {
      type: "enum",
      enum: Object.values(paymentStatus),
      default: paymentStatus.PENDING,
    },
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
  },

  indices: [
    {
      name: "idxPaymentOrder",
      columns: ["order"],
    },
  ],
});
