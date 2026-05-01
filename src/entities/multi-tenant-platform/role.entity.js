const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Role",
  tableName: "roles",

  columns: {
    id: { type: Number, primary: true, generated: true },

    name: {
      type: String,
      nullable: false,
    },

    created_at: {
      type: "timestamp",
      createDate: true,
    },

    updated_at: {
      type: "timestamp",
      updateDate: true,
    },
  },

  relations: {
    tenant: {
      type: "many-to-one",
      target: "Tenant",
      joinColumn: { name: "tenant_id" },
      nullable: false,
      onDelete: "CASCADE",
    },

    permissions: {
      type: "one-to-many",
      target: "RolePermission",
      inverseSide: "role",
      cascade: true,
    },
  },

  indices: [
    {
      name: "unique_role_per_tenant",
      columns: ["name", "tenant"],
      unique: true,
    },
  ],
});
