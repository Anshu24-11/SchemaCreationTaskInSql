const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "TeamUser",
  tableName: "teamUsers",

  columns: {
    userId: {
      type: Number,
      primary: true,
    },
    teamId: {
      type: Number,
      primary: true,
    },
  },

  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "userId" },
      nullable: false,
      onDelete: "CASCADE",
    },

    team: {
      type: "many-to-one",
      target: "Team",
      joinColumn: { name: "teamId" },
      nullable: false,
      onDelete: "CASCADE",
    },
  },
});
