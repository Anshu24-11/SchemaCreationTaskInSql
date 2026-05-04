const { EntitySchema } = require("typeorm");
const { actionEnum } = require("../../constant");
module.exports = new EntitySchema({
  name: "AuditLog",
  tableName: "auditLogs",

  columns: {
    id: {
      type: Number,
      primary: true,
      generated: true,
    },

    action: {
      type: "enum",
      enum: Object.values(actionEnum),
      nullable: false,
    },

    entity: {
      type: String,
      nullable: false,
    },

    recordId: {
      type: Number,
      nullable: false,
    },

    before: {
      type: "json",
      nullable: true,
    },

    after: {
      type: "json",
      nullable: true,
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

    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "userId" },
      nullable: true,
      onDelete: "SET NULL",
    },
  },

  indices: [
    {
      name: "idxTenant",
      columns: ["tenant"],
    },
    {
      name: "idxUser",
      columns: ["user"],
    },
    {
      name: "idxEntityRecord",
      columns: ["entity", "recordId"],
    },
    {
      name: "idxCreatedAt",
      columns: ["createdAt"],
    },
  ],
});
