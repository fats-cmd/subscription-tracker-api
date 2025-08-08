// import { timeStamp } from "console";
import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "subscription name is required"],
      trim: true,
      minLength: 2,
      maxLength: 200,
    },

    price: {
      type: Number,
      required: [true, "Subscription price is required"],
      min: [0, "Price  must be =greater than 0"],
    },
    currency: {
      type: String,
      enum: ["NGN", "USD", "EUR", "GBP"],
      default: "USD",
    },
    frequency: {
      type: String,
      enum: [" daily", "weekly", "monthly", "yearly"],
    },
    category: {
      type: String,
      enum: [
        "Sports",
        "news",
        "entertainment",
        "Lifestyle",
        "technology",
        "finance",
        "politics",
        "other",
      ],
      required: true,
    },
    paymentMethod: {
      type: String,
      trim: true,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "cancelled", "expired"],
      default: "active",
    },
    startDate: {
      type: Date,
      required: true,
      validate: {
        validator: (value) => value <= new Date(),
        message: "start date must be in the past.",
      },
    },
    renewalDate: {
      type: Date || Number,
      required: true,
      validate: {
        validator: function (value) {
          return value <= this.startDate;
        },
        message: "start date must be after the start date.",
      },
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timeStamp: true }
);

// function to auto-calculate renewal date if missing
subscriptionSchema.pre("save", (next) => {
  if (!this.renewalDate) {
    const renewalPeriods = {
      daily: 1,
      weekly: 7,
      monthly: 30,
      yearly: 365,
    };

    this.renewalDate = new Date(this.startDate);
    this.renewalDate.startDate(
      this.renewalDate.getDate() + renewalPeriods[this.frequency]
    );
  }

  // auto-update date if due date reaches
  if (this.renewalDate <= new Date()) {
    this.status = "expired";
  }

  next();

  const Subscription = mongoose.model("Subscription", subscriptionSchema)
});
