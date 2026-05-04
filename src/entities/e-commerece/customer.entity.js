const { EntitySchema, Unique } = require("typeorm");

module.exports = new EntitySchema({
  name: "Customer",
  tableName: "customers",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
    mobileNumber: { type: String, nullable: false, unique: true, length: 10 },
    address: { type: String, nullable: false },
    email: { type: String, nullable: false, unique: true },
    createdAt: { type: "timestamp", createDate: true },
    updatedAt: { type: "timestamp", updateDate: true },
  },
  relations: {
    order: {
      type: "one-to-many",
      target: "Order",
      inverseSide: "customer",
    },
  },
});
