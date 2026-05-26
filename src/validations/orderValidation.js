const Joi = require("joi");

const createOrderSchema = Joi.object({

  orderType: Joi.string().required(),

  tableId: Joi.number().allow(null),

  items: Joi.array().items(

    Joi.object({

      menuItemId: Joi.number().required(),

      quantity: Joi.number().min(1).required(),

      price: Joi.number().min(0).required(),

      notes: Joi.string().allow("", null),

      seatNumber: Joi.number().allow(null)

    })

  ).min(1).required()

});

const updateOrderSchema = Joi.object({

  items: Joi.array().items(

    Joi.object({

      menuItemId: Joi.number().required(),

      quantity: Joi.number().min(1).required(),

      price: Joi.number().min(0).required(),

      notes: Joi.string().allow("", null),

      seatNumber: Joi.number().allow(null)

    })

  ).min(1).required()

});

const paymentSchema = Joi.object({

  paymentMethod: Joi.string().required(),

  amount: Joi.number().min(1).required(),

  transactionRef: Joi.string().allow("", null)

});

const discountSchema = Joi.object({

  discountType: Joi.string()
    .valid("PERCENTAGE", "FLAT")
    .required(),

  discountValue: Joi.number()
    .min(0)
    .required(),

  couponCode: Joi.string().allow("", null)

});

module.exports = {
  createOrderSchema,
  updateOrderSchema,
  paymentSchema,
  discountSchema
};