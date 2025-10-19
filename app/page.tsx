"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { talkToSalesAction } from "./actions";
import SubmitButton from "./components/SubmitButton";

import { useActionState } from "react";
import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod";
import { submissionSchema } from "./zodSchema";

export default function Home() {
  const [salesResult, salesAction] = useActionState(
    talkToSalesAction,
    undefined
  );

  const [saleForm, salesFields] = useForm({
    lastResult: salesResult,

    onValidate({ formData }) {
      return parseWithZod(formData, { schema: submissionSchema });
    },

    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  });

  return (
    <section className=" min-h-screen w-screen flex flex-col items-center justify-center  px-5">
      <h1 className=" text-4xl font-bold mb-7"> Contact Us </h1>
      <Card className=" max-w-[500px] w-full ">
        <Tabs defaultValue="sale">
          <CardContent>
            <TabsList className="grid grid-cols-2 w-full mt-0">
              <TabsTrigger value="sale"> Talk to Sales </TabsTrigger>
              <TabsTrigger value="support"> Support </TabsTrigger>
            </TabsList>

            <TabsContent value="sale">
              <p className="text-muted-foreground text-sm ">
                You want to integrate your product with us ? We can help you.
                Please Contact us down below{" "}
              </p>

              <form
                className=" flex flex-col gap-y-4 mt-5"
                action={salesAction}
                id={saleForm.id}
                onSubmit={saleForm.onSubmit}
                noValidate
              >
                <input type="hidden" name="_gotcha" />
                <div className="grid space-y-1">
                  <Label>Name</Label>
                  <Input
                    placeholder="John Doe"
                    name={salesFields.name.name}
                    defaultValue={salesFields.name.initialValue}
                    key={salesFields.name.key}
                  />
                  <p className="text-red-500 text-sm">
                    {salesFields.name.errors}
                  </p>
                </div>
                <div className="grid space-y-1">
                  <label>Email</label>
                  <Input
                    placeholder="Johe.doe@example.com"
                    name={salesFields.email.name}
                    key={salesFields.email.key}
                    defaultValue={salesFields.email.initialValue}
                  />
                  <p className="text-red-500 text-sm">
                    {salesFields.email.errors}
                  </p>
                </div>
                <div className="grid space-y-1">
                  <label>Question or Problem</label>
                  <Textarea
                    className="h-32"
                    placeholder="Please share some details about your needs..."
                    name={salesFields.message.name}
                    key={salesFields.message.key}
                    defaultValue={salesFields.message.initialValue}
                  />
                  <p className="text-red-500 text-sm">
                    {salesFields.message.errors}
                  </p>
                </div>
                <SubmitButton />
              </form>
            </TabsContent>
            {/* support  */}
            <TabsContent value="support">
              <p className="text-muted-foreground text-sm ">
                Troubleshoot a technical or payment problem.
              </p>
              <form className="flex flex-col gap-y-5 mt-5">
                <input type="hidden" name="_gotcha" />
                <div className="grid space-y-1 ">
                  <label>Name</label>
                  <Input placeholder="John doe" />
                </div>
                <div className=" grid space-y-1 ">
                  <label>Email</label>
                  <Input placeholder="Johne.doe@exmaple.com" />
                </div>
                <div className="grid space-y-1">
                  <label>Problem</label>
                  <Textarea placeholder="What is wrong ?" className="h-32" />
                </div>
                <div className=" grid space-y-1 ">
                  <label>Asset</label>
                  <Input type="file" />
                </div>
                <SubmitButton />
              </form>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </section>
  );
}
