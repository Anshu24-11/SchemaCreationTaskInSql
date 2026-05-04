const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Member",
  tableName: "members",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
    mobileNumber: { type: String, nullable: false, unique: true, length: 10 },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },

    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },
  relations: {
    borrows: {
      type: "one-to-many",
      target: "Borrow",
      inverseSide: "member",
    },
  },
});
