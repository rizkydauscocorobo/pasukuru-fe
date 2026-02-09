"use client";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { passwordSchema } from "@/lib/schema";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  nameKana: z.string().min(1, "Name in Kana is required"),
  password: passwordSchema,
  phoneNumber: z.string().min(1, "Phone number is required"),
  postalCode: z.string().min(1, "Postal code is required"),
  prefectureId: z.number().min(1, "Prefecture is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  address: z.string().min(1, "Address is required"),
  token: z.string().min(1, "Token is required"),
});

type FormData = z.infer<typeof formSchema>;

interface Prefecture {
  id: number;
  label: string;
}

interface CompleteRegisterFormProps {
  token: string;
}

export default function CompleteRegisterForm({
  token,
}: CompleteRegisterFormProps): React.ReactElement {
  const [isLoading, setIsLoading] = useState(false);
  const [prefectures, setPrefectures] = useState<Prefecture[]>([]);
  const [prefecturesLoading, setPrefecturesLoading] = useState(true);
  const [prefecturesError, setPrefecturesError] = useState<string | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      nameKana: "",
      password: "",
      phoneNumber: "",
      postalCode: "",
      prefectureId: 0,
      dateOfBirth: "",
      address: "",
      token: token,
    },
  });

  // Fetch prefecture data on component mount
  useEffect(() => {
    const fetchPrefectures = async () => {
      try {
        setPrefecturesLoading(true);
        setPrefecturesError(null);

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/prefecture-type`
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch prefectures: ${response.status}`);
        }

        const data: Prefecture[] = await response.json();
        setPrefectures(data);
      } catch (error) {
        console.error("Error fetching prefectures:", error);
        setPrefecturesError(
          error instanceof Error ? error.message : "Failed to load prefectures"
        );
        toast.error("Failed to load prefecture options");
      } finally {
        setPrefecturesLoading(false);
      }
    };

    fetchPrefectures();
  }, []);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/register/process`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );
      if (res.ok) {
        toast.success("Registration completed successfully! Please login.");
        // Redirect to login page
        window.location.href = "/login";
      } else {
        const errorData = await res.json();
        console.error("Registration failed:", errorData);
        toast.error("Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Registration failed:", err);
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter your name"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="nameKana"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name in Kana</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter your name in Kana"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="password"
                  placeholder="Enter your password"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phoneNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="tel"
                  placeholder="Enter your phone number"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="postalCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Postal Code</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter your postal code"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="prefectureId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Prefecture</FormLabel>
              <FormControl>
                <Select
                  disabled={isLoading || prefecturesLoading}
                  onValueChange={(value) => field.onChange(parseInt(value))}
                  value={field.value ? field.value.toString() : ""}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={
                        prefecturesLoading
                          ? "Loading prefectures..."
                          : prefecturesError
                          ? "Error loading prefectures"
                          : "Select a prefecture"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent className="max-h-[200px] overflow-y-auto">
                    {prefectures.map((prefecture) => (
                      <SelectItem
                        key={prefecture.id}
                        value={prefecture.id.toString()}
                      >
                        {prefecture.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
              {prefecturesError && (
                <p className="text-sm text-destructive mt-1">
                  {prefecturesError}
                </p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="dateOfBirth"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date of Birth</FormLabel>
              <FormControl>
                <Input {...field} type="date" disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  placeholder="Enter your address"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full mt-4" disabled={isLoading}>
          {isLoading ? "Creating Account..." : "Complete Registration"}
        </Button>
      </form>
    </Form>
  );
}
