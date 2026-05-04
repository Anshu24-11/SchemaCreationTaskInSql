const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Member",
  tableName: "members",

  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, nullable: false },
    mobileNumber: { type: String, nullable: false, unique: true },
  },
});
