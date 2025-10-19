"use server";

import { parseWithZod } from "@conform-to/zod";
import { redirect } from "next/navigation";
import { submissionSchema } from "./zodSchema";

export const talkToSalesAction = async (
  prevState: unknown,
  formData: FormData
) => {
  const submission = parseWithZod(formData, {
    schema: submissionSchema,
  });

  if (submission.status !== "success") {
    return submission.reply();
  }
  const endpoint = process.env.TALK_TO_SALES_URL!;
  const response = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Something went wrong");
  }

  return redirect("/success");
};
