const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "BookCopy",
  tableName: "bookCopies",

  columns: {
    id: { type: Number, primary: true, generated: true },
    copyNumber: { type: Number, nullable: false },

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
    book: {
      type: "many-to-one",
      target: "Book",
      joinColumn: { name: "bookId" },
      nullable: false,
    },

    borrows: {
      type: "one-to-many",
      target: "Borrow",
      inverseSide: "bookCopy",
    },
  },
  uniques: [
    {
      name: "UniqueBookCopyNumber",
      columns: ["book", "copyNumber"],
    },
  ],
  indices: [
    {
      name: "idxBook",
      columns: ["book"],
    },
  ],
});
