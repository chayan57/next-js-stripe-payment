"use server";

import { headers } from "next/headers";
import { stripe } from "../lib/stripe";
import { formatAmountForStripe } from "../lib/stripe-helpers";

const CURRENCY = "bdt";

export async function createCheckoutSession(data) {
  const ui_mode = "hosted";

  // FIX
  const headersList = await headers();
  const origin = headersList.get("origin");

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",

    submit_type: "auto",

    line_items: [
      {
        quantity: 1,

        price_data: {
          currency: CURRENCY,

          product_data: {
            name: "How to be happy",
          },

          unit_amount: formatAmountForStripe(1000, CURRENCY),
        },
      },
    ],

    ...(ui_mode === "hosted" && {
      success_url: `${origin}/enroll-success?session_id={CHECKOUT_SESSION_ID}&courseId=123456`,
      cancel_url: `${origin}/courses`,
    }),

    ui_mode,
  });

  return {
    client_secret: checkoutSession.client_secret,
    url: checkoutSession.url,
  };
}