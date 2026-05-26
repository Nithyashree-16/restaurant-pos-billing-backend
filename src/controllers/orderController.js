const orderService = require("../services/orderService");

const {
  createOrderSchema,
  updateOrderSchema,
  paymentSchema,
  discountSchema
} = require("../validations/orderValidation");

const createOrder = async (req, res) => {

  try {

    const { error } =
      createOrderSchema.validate(req.body);

    if (error) {

      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });

    }

    const result =
      await orderService.createOrder(req.body);

    req.app.get("io").emit(
      "orderCreated",
      result
    );

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getOrderById = async (req, res) => {

  try {

    const orderId = parseInt(req.params.id);

    const result =
      await orderService.getOrderById(orderId);

    res.status(200).json({
      success: true,
      message: "Order fetched successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getAllOrders = async (req, res) => {

  try {

    const result =
      await orderService.getAllOrders();

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const updateOrder = async (req, res) => {

  try {

    const { error } =
      updateOrderSchema.validate(req.body);

    if (error) {

      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });

    }

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.updateOrder(
        orderId,
        req.body
      );

    req.app.get("io").emit(
      "orderUpdated",
      result
    );

    res.status(200).json({
      success: true,
      message: "Order updated successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const deleteOrderItem = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.orderId);

    const itemId =
      parseInt(req.params.itemId);

    const result =
      await orderService.deleteOrderItem(
        orderId,
        itemId
      );

    req.app.get("io").emit(
      "itemDeleted",
      result
    );

    res.status(200).json({
      success: true,
      message: "Item deleted successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const holdOrder = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.holdOrder(orderId);

    req.app.get("io").emit(
      "orderHeld",
      result
    );

    res.status(200).json({
      success: true,
      message: "Order held successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const resumeOrder = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.resumeOrder(orderId);

    req.app.get("io").emit(
      "orderResumed",
      result
    );

    res.status(200).json({
      success: true,
      message: "Order resumed successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const applyDiscount = async (req, res) => {

  try {

    const { error } =
      discountSchema.validate(req.body);

    if (error) {

      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });

    }

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.applyDiscount(
        orderId,
        req.body
      );

    req.app.get("io").emit(
      "discountApplied",
      result
    );

    res.status(200).json({
      success: true,
      message: "Discount applied successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const createPayment = async (req, res) => {

  try {

    const { error } =
      paymentSchema.validate(req.body);

    if (error) {

      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });

    }

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.createPayment(
        orderId,
        req.body
      );

    req.app.get("io").emit(
      "paymentCreated",
      result
    );

    res.status(201).json({
      success: true,
      message: "Payment created successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const voidOrderItem = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.orderId);

    const itemId =
      parseInt(req.params.itemId);

    const result =
      await orderService.voidOrderItem(
        orderId,
        itemId
      );

    req.app.get("io").emit(
      "itemVoided",
      result
    );

    res.status(200).json({
      success: true,
      message: "Item voided successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const refundPayment = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.refundPayment(
        orderId
      );

    req.app.get("io").emit(
      "paymentRefunded",
      result
    );

    res.status(200).json({
      success: true,
      message: "Payment refunded successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const applyServiceCharge = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.applyServiceCharge(
        orderId,
        req.body
      );

    req.app.get("io").emit(
      "serviceChargeApplied",
      result
    );

    res.status(200).json({
      success: true,
      message: "Service charge applied successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const applyHappyHour = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.applyHappyHour(
        orderId
      );

    req.app.get("io").emit(
      "happyHourApplied",
      result
    );

    res.status(200).json({
      success: true,
      message: "Happy hour applied successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const generateInvoice = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.generateInvoice(
        orderId
      );

    req.app.get("io").emit(
      "invoiceGenerated",
      result
    );

    res.status(200).json({
      success: true,
      message: "Invoice generated successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const generateQrCode = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.generateQrCode(
        orderId
      );

    req.app.get("io").emit(
      "qrGenerated",
      result
    );

    res.status(200).json({
      success: true,
      message: "QR code generated successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const generatePdfInvoice = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    await orderService.generatePdfInvoice(
      orderId,
      res
    );

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const mergeTables = async (req, res) => {

  try {

    const result =
      await orderService.mergeTables(
        req.body
      );

    req.app.get("io").emit(
      "tablesMerged",
      result
    );

    res.status(200).json({
      success: true,
      message: "Tables merged successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const redeemLoyalty = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.redeemLoyalty(
        orderId,
        req.body
      );

    req.app.get("io").emit(
      "loyaltyRedeemed",
      result
    );

    res.status(200).json({
      success: true,
      message: "Loyalty redeemed successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const thermalPrint = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.thermalPrint(
        orderId
      );

    res.status(200).json({
      success: true,
      message: "Thermal print data generated",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const sendWhatsAppInvoice = async (
  req,
  res
) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.sendWhatsAppInvoice(
        orderId
      );

    req.app.get("io").emit(
      "whatsappInvoiceSent",
      result
    );

    res.status(200).json({
      success: true,
      message: "WhatsApp invoice sent successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const sendEmailInvoice = async (
  req,
  res
) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.sendEmailInvoice(
        orderId
      );

    req.app.get("io").emit(
      "emailInvoiceSent",
      result
    );

    res.status(200).json({
      success: true,
      message: "Email invoice sent successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const repeatOrder = async (req, res) => {

  try {

    const orderId =
      parseInt(req.params.id);

    const result =
      await orderService.repeatOrder(
        orderId
      );

    req.app.get("io").emit(
      "orderRepeated",
      result
    );

    res.status(201).json({
      success: true,
      message: "Order repeated successfully",
      data: result
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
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
};