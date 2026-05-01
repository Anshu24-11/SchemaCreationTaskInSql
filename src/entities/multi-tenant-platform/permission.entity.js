const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "RolePermission",
  tableName: "role_permissions",

  columns: {
    id: { type: Number, primary: true, generated: true },

    permission: {
      type: String,
      nullable: false,
    },
  },

  relations: {
    role: {
      type: "many-to-one",
      target: "Role",
      joinColumn: { name: "role_id" },
      nullable: false,
      onDelete: "CASCADE",
    },
  },
});
