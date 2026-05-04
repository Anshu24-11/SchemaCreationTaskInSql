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
    tenant: {
      type: "many-to-one",
      target: "Tenant",
      joinColumn: { name: "tenantId" },
      nullable: false,
      onDelete: "CASCADE",
    },

    permissions: {
      type: "one-to-many",
      target: "RolePermission",
      inverseSide: "role",
      cascade: true,
    },

    userTenants: {
      type: "one-to-many",
      target: "UserTenant",
      inverseSide: "role",
    },
  },

  indices: [
    {
      name: "uniqueRolePerTenant",
      columns: ["name", "tenant"],
      unique: true,
    },
  ],
});
