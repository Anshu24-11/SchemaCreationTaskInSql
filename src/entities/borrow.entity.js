const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Borrow",
  tableName: "borrows",

  columns: {
    id: { type: Number, primary: true, generated: true },

    borrowedAt: {
      type: "timestamp",
      default: () => "CURRENT_TIMESTAMP",
    },

    returnedAt: {
      type: "timestamp",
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
    member: {
      type: "many-to-one",
      target: "Member",
      joinColumn: { name: "memberId" },
      nullable: false,
    },

    book: {
      type: "many-to-one",
      target: "Book",
      joinColumn: { name: "bookId" },
      nullable: false,
    },
    bookCopy: {
      type: "many-to-one",
      target: "BookCopy",
      joinColumn: { name: "bookCopyId" },
      nullable: false,
    },
  },

  indices: [
    {
      name: "idxMember",
      columns: ["member"],
    },
    {
      name: "idxBook",
      columns: ["book"],
    },
  ],
});
