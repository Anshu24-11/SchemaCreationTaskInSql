const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Borrow",
  tableName: "borrow",

  columns: {
    id: { type: Number, primary: true, generated: true },

    startDate: {
      type: "timestamp",
      default: () => "CURRENT_TIMESTAMP",
    },

    endDate: {
      type: "timestamp",
      nullable: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },

  relations: {
    member: {
      type: "many-to-one",
      target: "Member",
      joinColumn: { name: "member_id" },
      nullable: false,
    },

    book: {
      type: "many-to-one",
      target: "Book",
      joinColumn: { name: "book_id" },
      nullable: false,
    },
  },

  indices: [
    {
      name: "unique_active_borrow",
      columns: ["member", "book", "isActive"],
      unique: true,
    },
    {
      name: "idx_member",
      columns: ["member"],
    },
    {
      name: "idx_book",
      columns: ["book"],
    },
  ],
});
