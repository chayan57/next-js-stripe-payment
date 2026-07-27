"use client";

import { createCheckoutSession } from "../action/stripe";

export function EnroleCourse({ asLink }) {
  const formAction = async (data) => {
    const { url } = await createCheckoutSession(data);

    window.location.assign(url);
  };

  return (
    <>
      <form action={formAction}>
        {asLink ? (
          <button type="submit" className="px-3">
            Enroll
          </button>
        ) : (
          <button
            type="submit"
            className="px-5 rounded rounded-4"
          >
            Enroll
          </button>
        )}
      </form>
    </>
  );
}