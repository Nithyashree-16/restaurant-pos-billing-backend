const calculateSubtotal = (items) => {

  let subtotal = 0;

  for (const item of items) {

    subtotal +=
      item.price * item.quantity;
  }

  return subtotal;
};

const calculateTax = (
  subtotal,
  taxRate = 0.05
) => {

  return subtotal * taxRate;
};

const calculateGrandTotal = ({
  subtotal,
  taxAmount,
  discountAmount = 0,
  serviceCharge = 0
}) => {

  return (
    subtotal +
    taxAmount +
    serviceCharge -
    discountAmount
  );
};

module.exports = {
  calculateSubtotal,
  calculateTax,
  calculateGrandTotal
};