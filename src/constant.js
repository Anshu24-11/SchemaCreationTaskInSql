const statusEnum = {
  PLACED: "placed",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};
const paymentMethods = {
  CASHONDELIVERY: "cash on delivery",
  UPI: "upi",
  CARD: "card",
};
const paymentStatus = {
  PENDING: "pending",
  PROCESSING: "processing",
  SUCCESS: "success",
  FAILED: "failed",
  CANCELLED: "cancelled",
  REFUNDED: "refunded",
};
const actionEnum = {
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
};

module.exports = { statusEnum, paymentMethods, paymentStatus, actionEnum };
