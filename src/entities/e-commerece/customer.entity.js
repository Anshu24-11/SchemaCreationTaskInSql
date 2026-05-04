const { EntitySchema, Unique } = require("typeorm");

module.exports = new EntitySchema({
  name: "Customer",
  tableName: "customers",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
    mobileNumber: { type: String, nullable: false, unique: true },
    address: { type: String, nullable: false },
    email: { type: String, nullable: false, unique: true },
  },
  indices: [
    {
      name: "unique_email",
      columns: ["email"],
      unique: true,
    },
  ],
});
