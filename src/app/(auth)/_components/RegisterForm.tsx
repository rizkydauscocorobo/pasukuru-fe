"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { emailSchema } from "@/lib/schema";

const formSchema = z.object({
  email: emailSchema,
});

type FormData = z.infer<typeof formSchema>;
export default function RegisterForm({
  setIsSuccess,
}: {
  setIsSuccess?: (isSuccess: boolean) => void;
}): React.ReactElement {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/register/pre-registration`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json", // Added proper content type
          },
          body: JSON.stringify(data),
        }
      );
      if (res.ok) {
        // Redirect to login page or dashboard
        setIsSuccess && setIsSuccess(true);
      } else {
        // Handle error response
        const errorData = await res.json();
        console.error("Registration failed:", errorData);
      }
    } catch (err) {
      console.error("Registration failed:", err);
      toast.error("Failed to register. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input {...field} type="email" placeholder="Enter your email" />
              </FormControl>
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full mt-4" disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Create Account"}
        </Button>
      </form>
    </Form>
  );
}
