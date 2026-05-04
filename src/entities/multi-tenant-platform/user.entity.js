const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "User",
  tableName: "users",

  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },

    name: {
      type: String,
      nullable: false,
    },

    email: {
      type: String,
      nullable: false,
      unique: true,
    },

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
    userTenant: {
      type: "one-to-many",
      target: "UserTenant",
      inverseSide: "user",
    },
    teamUser: {
      type: "one-to-many",
      target: "TeamUser",
      inverseSide: "user",
    },
    auditLog: {
      type: "one-to-many",
      target: "AuditLog",
      inverseSide: "user",
    },
  },
});
