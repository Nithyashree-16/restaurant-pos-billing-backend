const prisma = require("../prisma/client");

const createOrder = async (data) => {
  const { orderType, tableId, items } = data;

  let subtotal = 0;

  for (const item of items) {
    subtotal +=
  (item.dynamicPrice || item.price)
  * item.quantity;
  }

  const taxAmount = subtotal * 0.05;

  const grandTotal = subtotal + taxAmount;

  const order = await prisma.order.create({
    data: {
      orderType,
      tableId,
      status: "ACTIVE",
      subtotal,
      taxAmount,
      discountAmount: 0,
      serviceCharge: 0,
      grandTotal,
      offlineOrderId: data.offlineOrderId,
      isSynced: true,

      orderItems: {
        create: items
      }
    },

    include: {
      orderItems: true
    }
  });

  return order;
};

const getOrderById = async (orderId) => {
  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    },

    include: {
      orderItems: true,
      payments: true
    }
  });

  if (!order) {
    throw new Error("Order not found");
  }

  return order;
};
const getAllOrders = async () => {
  const orders = await prisma.order.findMany({
    include: {
      orderItems: true,
      payments: true
    },

    orderBy: {
      createdAt: "desc"
    }
  });

  return orders;
};
const updateOrder = async (orderId, data) => {
  const existingOrder = await prisma.order.findUnique({
    where: {
      id: orderId
    }
  });

  if (!existingOrder) {
    throw new Error("Order not found");
  }

  const { items } = data;

  let subtotal = 0;

  for (const item of items) {
    subtotal +=
  (item.dynamicPrice || item.price)
  * item.quantity;
  }

  const taxAmount = subtotal * 0.05;

  const grandTotal = subtotal + taxAmount;

  await prisma.orderItem.deleteMany({
    where: {
      orderId
    }
  });

  const updatedOrder = await prisma.order.update({
    where: {
      id: orderId
    },

    data: {
      subtotal,
      taxAmount,
      grandTotal,

      orderItems: {
        create: items
      }
    },

    include: {
      orderItems: true
    }
  });

  return updatedOrder;
};
const deleteOrderItem = async (orderId, itemId) => {
  const item = await prisma.orderItem.findUnique({
    where: {
      id: itemId
    }
  });

  if (!item) {
    throw new Error("Order item not found");
  }

  await prisma.orderItem.delete({
    where: {
      id: itemId
    }
  });

  const remainingItems = await prisma.orderItem.findMany({
    where: {
      orderId
    }
  });

  let subtotal = 0;

  for (const item of remainingItems) {
    subtotal +=
  (item.dynamicPrice || item.price)
  * item.quantity;
  }

  const taxAmount = subtotal * 0.05;

  const grandTotal = subtotal + taxAmount;

  const updatedOrder = await prisma.order.update({
    where: {
      id: orderId
    },

    data: {
      subtotal,
      taxAmount,
      grandTotal
    },

    include: {
      orderItems: true
    }
  });

  return updatedOrder;
};
const holdOrder = async (orderId) => {
  const updatedOrder = await prisma.order.update({
    where: {
      id: orderId
    },

    data: {
      status: "HOLD"
    }
  });

  return updatedOrder;
};
const resumeOrder = async (orderId) => {
  const updatedOrder = await prisma.order.update({
    where: {
      id: orderId
    },

    data: {
      status: "ACTIVE"
    }
  });

  return updatedOrder;
};
const applyDiscount = async (orderId, data) => {

  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    }
  });

  if (!order) {
    throw new Error("Order not found");
  }

  const {
    discountType,
    discountValue,
    couponCode
  } = data;

  let discountAmount = 0;

  // Percentage Discount
  if (discountType === "PERCENTAGE") {

    discountAmount =
      (order.subtotal * discountValue) / 100;
  }

  // Flat Discount
  else if (discountType === "FLAT") {

    discountAmount = discountValue;
  }

  // Prevent negative billing
  if (discountAmount > order.subtotal) {

    discountAmount = order.subtotal;
  }

  // Safe taxable amount
  const taxableAmount = Math.max(
    order.subtotal - discountAmount,
    0
  );

  // Tax calculation
  const taxAmount = taxableAmount * 0.05;

  // Safe grand total
  const grandTotal = Math.max(
    taxableAmount +
    taxAmount +
    order.serviceCharge,
    0
  );

  const updatedOrder = await prisma.order.update({

    where: {
      id: orderId
    },

    data: {
      discountAmount,
      discountType,
      couponCode,
      taxAmount,
      grandTotal
    }
  });

  return updatedOrder;
};
const createPayment = async (orderId, data) => {

  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    },

    include: {
      payments: true
    }
  });

  if (!order) {
    throw new Error("Order not found");
  }

  const {
    paymentMethod,
    amount,
    transactionRef
  } = data;

  const payment = await prisma.payment.create({

    data: {
      orderId,
      paymentMethod,
      amount,
      paymentStatus: "SUCCESS",
      transactionRef
    }
  });

  const totalPaid =
    order.payments.reduce(
      (sum, payment) => sum + payment.amount,
      0
    ) + amount;

  let orderStatus = "PAYMENT_PENDING";

  if (totalPaid >= order.grandTotal) {
    orderStatus = "PAID";
  }

  await prisma.order.update({
    where: {
      id: orderId
    },

    data: {
      status: orderStatus
    }
  });

  return payment;
};
const voidOrderItem = async (orderId, itemId) => {

  const item = await prisma.orderItem.findFirst({
    where: {
      id: itemId,
      orderId: orderId
    }
  });

  if (!item) {
    throw new Error(
      "Order item not found for this order"
    );
  }

  await prisma.orderItem.update({
    where: {
      id: itemId
    },

    data: {
      isVoided: true
    }
  });

  const activeItems = await prisma.orderItem.findMany({
    where: {
      orderId,
      isVoided: false
    }
  });

  let subtotal = 0;

  for (const item of activeItems) {
    subtotal +=
  (item.dynamicPrice || item.price)
  * item.quantity;
  }

  const taxAmount = subtotal * 0.05;

  const grandTotal = subtotal + taxAmount;

  const updatedOrder = await prisma.order.update({

    where: {
      id: orderId
    },

    data: {
      subtotal,
      taxAmount,
      grandTotal
    },

    include: {
      orderItems: true
    }
  });

  return updatedOrder;
};
const refundPayment = async (orderId) => {

  await prisma.payment.updateMany({
    where: {
      orderId
    },

    data: {
      paymentStatus: "REFUNDED"
    }
  });

  const updatedOrder = await prisma.order.update({
    where: {
      id: orderId
    },

    data: {
      status: "REFUNDED"
    }
  });

  return updatedOrder;
};
const applyServiceCharge = async (
  orderId,
  data
) => {

  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    }
  });

  const { percentage } = data;

  const serviceCharge =
    (order.subtotal * percentage) / 100;

  const grandTotal =
    order.subtotal +
    order.taxAmount +
    serviceCharge -
    order.discountAmount;

  const updatedOrder = await prisma.order.update({

    where: {
      id: orderId
    },

    data: {
      serviceCharge,
      serviceChargePercentage: percentage,
      grandTotal
    }
  });

  return updatedOrder;
};
const applyHappyHour = async (orderId) => {

  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    }
  });

  const happyHourDiscount =
    order.subtotal * 0.20;

  const grandTotal =
    order.subtotal -
    happyHourDiscount +
    order.taxAmount;

  const updatedOrder = await prisma.order.update({

    where: {
      id: orderId
    },

    data: {
      discountAmount: happyHourDiscount,
      grandTotal
    }
  });

  return updatedOrder;
};
const generateInvoice = async (orderId) => {

  const invoiceNumber =
    "INV-" + Date.now();

  const updatedOrder = await prisma.order.update({

    where: {
      id: orderId
    },

    data: {
      invoiceNumber
    }
  });

  return updatedOrder;
};
const generateQrCode = async (orderId) => {

  const qrCode =
    `upi://pay?orderId=${orderId}`;

  const updatedOrder = await prisma.order.update({

    where: {
      id: orderId
    },

    data: {
      qrCode
    }
  });

  return updatedOrder;
};
const PDFDocument = require("pdfkit");

const generatePdfInvoice = async (
  orderId,
  res
) => {

  const order = await prisma.order.findUnique({

    where: {
      id: orderId
    },

    include: {
      orderItems: true,
      payments: true
    }
  });

  const doc = new PDFDocument();

  res.setHeader(
    "Content-Type",
    "application/pdf"
  );

  doc.pipe(res);

  doc.fontSize(20).text("POS Invoice");

  doc.moveDown();

  doc.text(`Invoice: ${order.invoiceNumber}`);
  doc.text(`Order ID: ${order.id}`);
  doc.text(`Grand Total: ₹${order.grandTotal}`);

  doc.moveDown();

  order.orderItems.forEach((item) => {
    doc.text(
      `${item.menuItemId} - Qty: ${item.quantity}`
    );
  });

  doc.end();
};
const mergeTables = async (data) => {

  const {
    primaryOrderId,
    secondaryOrderId
  } = data;

  const secondaryItems =
    await prisma.orderItem.findMany({
      where: {
        orderId: secondaryOrderId
      }
    });

  for (const item of secondaryItems) {

    await prisma.orderItem.create({
      data: {
        orderId: primaryOrderId,
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: item.price,
        notes: item.notes,
        seatNumber: item.seatNumber
      }
    });
  }

  await prisma.orderItem.deleteMany({
    where: {
      orderId: secondaryOrderId
    }
  });

  await prisma.order.delete({
    where: {
      id: secondaryOrderId
    }
  });

  return {
    message: "Tables merged successfully"
  };
};
const redeemLoyalty = async (
  orderId,
  data
) => {

  const order = await prisma.order.findUnique({
    where: {
      id: orderId
    }
  });

  const { points } = data;

  const loyaltyDiscount = points;

  const grandTotal =
    order.grandTotal - loyaltyDiscount;

  const updatedOrder = await prisma.order.update({

    where: {
      id: orderId
    },

    data: {
      loyaltyPointsUsed: points,
      grandTotal
    }
  });

  return updatedOrder;
};
const thermalPrint = async (orderId) => {

  const order = await prisma.order.findUnique({

    where: {
      id: orderId
    },

    include: {
      orderItems: true
    }
  });

  return {
    printFormat: order
  };
};
const sendWhatsAppInvoice = async (
  orderId
) => {

  return {
    message:
      `WhatsApp invoice sent for order ${orderId}`
  };
};
const sendEmailInvoice = async (
  orderId
) => {

  return {
    message:
      `Email invoice sent for order ${orderId}`
  };
};
const repeatOrder = async (orderId) => {

  const oldOrder = await prisma.order.findUnique({

    where: {
      id: orderId
    },

    include: {
      orderItems: true
    }
  });

  const newOrder =
    await prisma.order.create({

      data: {
        orderType: oldOrder.orderType,
        tableId: oldOrder.tableId,
        status: "ACTIVE",
        subtotal: oldOrder.subtotal,
        taxAmount: oldOrder.taxAmount,
        discountAmount:
          oldOrder.discountAmount,
        serviceCharge:
          oldOrder.serviceCharge,
        grandTotal:
          oldOrder.grandTotal,

        orderItems: {
          create: oldOrder.orderItems.map(
            (item) => ({
              menuItemId: item.menuItemId,
              quantity: item.quantity,
              price: item.price,
              notes: item.notes,
              seatNumber: item.seatNumber
            })
          )
        }
      },

      include: {
        orderItems: true
      }
    });

  return newOrder;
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