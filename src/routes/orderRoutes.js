const express = require("express");
const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const roleMiddleware =
  require("../middleware/roleMiddleware");

const {
  createOrder,
  getOrderById,
  getAllOrders,
  updateOrder,
  deleteOrderItem,
  holdOrder,
  resumeOrder,
  applyDiscount,
  createPayment,
  voidOrderItem,
  refundPayment,
  applyServiceCharge,
  applyHappyHour,
  generateInvoice,
  generateQrCode,
  generatePdfInvoice,
  mergeTables,
  redeemLoyalty,
  thermalPrint,
  sendWhatsAppInvoice,
  sendEmailInvoice,
  repeatOrder
} = require("../controllers/orderController");

/**
 * @swagger
 * /orders/create:
 *   post:
 *     summary: Create a new order
 *     tags:
 *       - Orders
 */
router.post("/create", createOrder);

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags:
 *       - Orders
 */
router.get("/:id", getOrderById);

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Get all orders
 *     tags:
 *       - Orders
 */
router.get("/", getAllOrders);

/**
 * @swagger
 * /orders/{id}:
 *   patch:
 *     summary: Update order
 *     tags:
 *       - Orders
 */
router.patch("/:id", updateOrder);

/**
 * @swagger
 * /orders/{orderId}/items/{itemId}:
 *   delete:
 *     summary: Delete item from order
 *     tags:
 *       - Orders
 */
router.delete(
  "/:orderId/items/:itemId",
  deleteOrderItem
);

/**
 * @swagger
 * /orders/{id}/hold:
 *   patch:
 *     summary: Hold order
 *     tags:
 *       - Orders
 */
router.patch("/:id/hold", holdOrder);

/**
 * @swagger
 * /orders/{id}/resume:
 *   patch:
 *     summary: Resume order
 *     tags:
 *       - Orders
 */
router.patch("/:id/resume", resumeOrder);

/**
 * @swagger
 * /orders/{id}/apply-discount:
 *   patch:
 *     summary: Apply discount
 *     tags:
 *       - Orders
 */
router.patch(
  "/:id/apply-discount",
  authMiddleware,
  roleMiddleware(
    "CASHIER",
    "MANAGER",
    "ADMIN"
  ),
  applyDiscount
);

/**
 * @swagger
 * /orders/{id}/payments:
 *   post:
 *     summary: Create payment
 *     tags:
 *       - Payments
 */
router.post(
  "/:id/payments",
  authMiddleware,
  roleMiddleware(
    "CASHIER",
    "MANAGER",
    "ADMIN"
  ),
  createPayment
);

/**
 * @swagger
 * /orders/{orderId}/items/{itemId}/void:
 *   patch:
 *     summary: Void item
 *     tags:
 *       - Orders
 */
router.patch(
  "/:orderId/items/:itemId/void",
  authMiddleware,
  roleMiddleware("MANAGER", "ADMIN"),
  voidOrderItem
);

/**
 * @swagger
 * /orders/{id}/refund:
 *   post:
 *     summary: Refund payment
 *     tags:
 *       - Payments
 */
router.post(
  "/:id/refund",
  authMiddleware,
  roleMiddleware("MANAGER", "ADMIN"),
  refundPayment
);

/**
 * @swagger
 * /orders/{id}/service-charge:
 *   patch:
 *     summary: Apply service charge
 *     tags:
 *       - Orders
 */
router.patch(
  "/:id/service-charge",
  authMiddleware,
  roleMiddleware("MANAGER", "ADMIN"),
  applyServiceCharge
);

/**
 * @swagger
 * /orders/{id}/happy-hour:
 *   patch:
 *     summary: Apply happy hour pricing
 *     tags:
 *       - Orders
 */
router.patch("/:id/happy-hour", applyHappyHour);

/**
 * @swagger
 * /orders/{id}/generate-invoice:
 *   post:
 *     summary: Generate invoice
 *     tags:
 *       - Invoice
 */
router.post(
  "/:id/generate-invoice",
  generateInvoice
);

/**
 * @swagger
 * /orders/{id}/generate-qr:
 *   post:
 *     summary: Generate QR code
 *     tags:
 *       - Invoice
 */
router.post("/:id/generate-qr", generateQrCode);

/**
 * @swagger
 * /orders/{id}/pdf:
 *   get:
 *     summary: Generate PDF invoice
 *     tags:
 *       - Invoice
 */
router.get("/:id/pdf", generatePdfInvoice);

/**
 * @swagger
 * /orders/merge-tables:
 *   post:
 *     summary: Merge tables
 *     tags:
 *       - Orders
 */
router.post(
  "/merge-tables",
  authMiddleware,
  roleMiddleware("MANAGER", "ADMIN"),
  mergeTables
);

/**
 * @swagger
 * /orders/{id}/redeem-loyalty:
 *   patch:
 *     summary: Redeem loyalty points
 *     tags:
 *       - Loyalty
 */
router.patch(
  "/:id/redeem-loyalty",
  redeemLoyalty
);

/**
 * @swagger
 * /orders/{id}/thermal-print:
 *   get:
 *     summary: Thermal print
 *     tags:
 *       - Invoice
 */
router.get(
  "/:id/thermal-print",
  thermalPrint
);

/**
 * @swagger
 * /orders/{id}/send-whatsapp:
 *   post:
 *     summary: Send WhatsApp invoice
 *     tags:
 *       - Invoice
 */
router.post(
  "/:id/send-whatsapp",
  sendWhatsAppInvoice
);

/**
 * @swagger
 * /orders/{id}/send-email:
 *   post:
 *     summary: Send email invoice
 *     tags:
 *       - Invoice
 */
router.post(
  "/:id/send-email",
  sendEmailInvoice
);

/**
 * @swagger
 * /orders/{id}/repeat:
 *   post:
 *     summary: Repeat previous order
 *     tags:
 *       - Orders
 */
router.post("/:id/repeat", repeatOrder);

module.exports = router;