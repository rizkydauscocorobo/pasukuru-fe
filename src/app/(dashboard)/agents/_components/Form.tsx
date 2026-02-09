"use client";

import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

import {
  Loader2,
  Save,
  X,
  Upload,
  User,
  Mail,
  Lock,
  Shield,
  Phone,
  MapPin,
  Calendar,
  Building,
  CreditCard,
  UserCheck,
  Hash,
  Gift,
  Tag,
} from "lucide-react";

import { useContextForm } from "../_hooks/use-form";
import { type FormData } from "../_lib/validation";
import { CONTEXT } from "../_lib/constant";
import { useListQuery as useListAgentQuery } from "@/services/agents/query";
import { useListQuery as useListMemberQuery } from "@/services/members/query";

interface FormProps {
  mode?: "create" | "edit";
  initialData?: Partial<FormData>;
  onSuccess?: (data: FormData) => void;
  onError?: (error: Error) => void;
  onCancel?: () => void;
  className?: string;
  showCard?: boolean;
}

export function FormComponent({
  mode = "create",
  initialData,
  onSuccess,
  onError,
  onCancel,
  className = "",
  showCard = true,
}: FormProps) {
  const { form, isLoading, isDirty, isValid, onSubmit, resetForm } =
    useContextForm({
      mode,
      initialData,
      onSuccess,
      onError,
    });

  const {
    data: agentList,
    isLoading: isLoadingAgent,
    error: errorAgent,
  } = useListAgentQuery({
    page: 1,
    limit: 100,
    orderByField: "name",
    orderByDirection: "ASC",
  });

  const {
    data: memberList,
    isLoading: isLoadingMember,
    error: errorMember,
  } = useListMemberQuery({
    page: 1,
    limit: 100,
    orderByField: "email",
    orderByDirection: "ASC",
  });

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      resetForm();
    }
  };

  const formContent = (
    <Form {...form}>
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Personal Information Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b pb-2">
            Personal Information
          </h3>

          {/* Avatar File Upload Field */}
          {/* <FormField
            control={form.control}
            name="avatarImageFile"
            render={({ field: { value, onChange, ...field } }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <User className="inline w-4 h-4 mr-2" />
                  Avatar Image
                </FormLabel>
                <FormControl>
                  <div className="flex items-center gap-3">
                    <Input
                      {...field}
                      type="file"
                      accept="image/jpeg,image/png,image/gif,image/webp"
                      disabled={isLoading}
                      className="w-full"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        onChange(file);
                      }}
                      aria-describedby="avatar-description avatar-error"
                    />
                    <Upload className="h-4 w-4 text-muted-foreground" />
                  </div>
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="avatar-description"
                >
                  Upload an avatar image (JPEG, PNG, GIF, or WebP, max 5MB)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          {/* Name Field */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <User className="inline w-4 h-4 mr-2" />
                  Full Name <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter full name"
                    disabled={isLoading}
                    className="w-full"
                    autoComplete="name"
                    aria-describedby="name-description name-error"
                    maxLength={255}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="name-description"
                >
                  Enter the agent's full name (1-255 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Date of Birth Field */}
          {/* <FormField
            control={form.control}
            name="dateOfBirth"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Calendar className="inline w-4 h-4 mr-2" />
                  Date of Birth
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="date"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="dob-description"
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="dob-description"
                >
                  Select the agent's date of birth
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          {/* Email Field */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Mail className="inline w-4 h-4 mr-2" />
                  Email Address <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="Enter email address"
                    disabled={isLoading}
                    className="w-full"
                    autoComplete="email"
                    aria-describedby="email-description email-error"
                    maxLength={254}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="email-description"
                >
                  Enter a valid email address (5-254 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password Field */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Lock className="inline w-4 h-4 mr-2" />
                  Password <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="password"
                    placeholder="Enter password"
                    disabled={isLoading}
                    className="w-full"
                    autoComplete="new-password"
                    aria-describedby="password-description password-error"
                    maxLength={128}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="password-description"
                >
                  Password must be 8-128 characters with uppercase, lowercase,
                  number, and special character
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone Field */}
          <FormField
            control={form.control}
            name="tel"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Phone className="inline w-4 h-4 mr-2" />
                  Phone Number
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    placeholder="Enter phone number"
                    disabled={isLoading}
                    className="w-full"
                    autoComplete="tel"
                    aria-describedby="tel-description"
                    maxLength={20}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="tel-description"
                >
                  Enter phone number (max 20 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Address Field */}
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <MapPin className="inline w-4 h-4 mr-2" />
                  Address
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter address"
                    disabled={isLoading}
                    className="w-full"
                    autoComplete="address-line1"
                    aria-describedby="address-description"
                    maxLength={500}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="address-description"
                >
                  Enter the agent's address (max 500 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Agent Information Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b pb-2">
            Agent Information
          </h3>

          {/* Member Field */}
          <FormField
            control={form.control}
            name="memberId"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <UserCheck className="inline w-4 h-4 mr-2" />
                  Member
                </FormLabel>
                <FormControl>
                  <Select
                    disabled={isLoadingMember || isLoading}
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    value={field.value ? field.value.toString() : ""}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          isLoadingMember
                            ? "Loading members..."
                            : errorMember
                            ? "Error loading members"
                            : "Select a member"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent className="max-h-[200px] overflow-y-auto">
                      {memberList?.data?.map((member) => (
                        <SelectItem
                          key={member?.id?.toString() || ""}
                          value={member?.id?.toString() || ""}
                        >
                          {member?.email || ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="member-id-description"
                >
                  Enter the associated member
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Parent Agent Field */}
          <FormField
            control={form.control}
            name="parentAgentId"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <User className="inline w-4 h-4 mr-2" />
                  Parent Agent
                </FormLabel>
                <FormControl>
                  <Select
                    disabled={isLoadingAgent || isLoading}
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    value={field.value ? field.value.toString() : ""}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          isLoadingAgent
                            ? "Loading agents..."
                            : errorAgent
                            ? "Error loading agents"
                            : "Select a parent agent"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent className="max-h-[200px] overflow-y-auto">
                      {agentList?.data?.map((agent) => (
                        <SelectItem
                          key={agent?.id?.toString() || ""}
                          value={agent?.id?.toString() || ""}
                        >
                          {agent?.name || ""}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="parent-agent-description"
                >
                  Enter the parent agent ID (positive number)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Manager Name Field */}
          <FormField
            control={form.control}
            name="managerName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <UserCheck className="inline w-4 h-4 mr-2" />
                  Manager Name <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter manager name"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="manager-description"
                    maxLength={255}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="manager-description"
                >
                  Enter the manager's name (1-255 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Status Type ID Field */}
          <FormField
            control={form.control}
            name="statusTypeId"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Shield className="inline w-4 h-4 mr-2" />
                  Status <span className="text-destructive">*</span>
                </FormLabel>
                <Select
                  onValueChange={(value) => field.onChange(Number(value))}
                  value={field.value?.toString()}
                  disabled={isLoading}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select agent status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="1">Active</SelectItem>
                    <SelectItem value="2">Inactive</SelectItem>
                    <SelectItem value="3">Invited</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription className="text-xs text-muted-foreground">
                  Select the agent's current status
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Banking Information Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b pb-2">
            Banking Information
          </h3>

          {/* Bank Name Field */}
          <FormField
            control={form.control}
            name="bankName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Building className="inline w-4 h-4 mr-2" />
                  Bank Name <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter bank name"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="bank-name-description"
                    maxLength={255}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="bank-name-description"
                >
                  Enter the bank name (1-255 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Bank Branch Name Field */}
          <FormField
            control={form.control}
            name="bankBranchName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Building className="inline w-4 h-4 mr-2" />
                  Bank Branch Name <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter bank branch name"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="bank-branch-description"
                    maxLength={255}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="bank-branch-description"
                >
                  Enter the bank branch name (1-255 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Bank Type Field */}
          <FormField
            control={form.control}
            name="bankType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <CreditCard className="inline w-4 h-4 mr-2" />
                  Bank Type <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter bank type"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="bank-type-description"
                    maxLength={100}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="bank-type-description"
                >
                  Enter the bank account type (1-100 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Bank Number Field */}
          <FormField
            control={form.control}
            name="bankNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <CreditCard className="inline w-4 h-4 mr-2" />
                  Bank Account Number{" "}
                  <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter bank account number"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="bank-number-description"
                    maxLength={50}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="bank-number-description"
                >
                  Enter the bank account number (1-50 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Bank User Name Field */}
          <FormField
            control={form.control}
            name="bankUserName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <User className="inline w-4 h-4 mr-2" />
                  Bank Account Holder Name{" "}
                  <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter account holder name"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="bank-user-description"
                    maxLength={255}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="bank-user-description"
                >
                  Enter the bank account holder name (1-255 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Settings Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground border-b pb-2">
            Settings
          </h3>

          {/* Bonus Setting Enabled Field */}
          <FormField
            control={form.control}
            name="bonusSettingEnabled"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value === 1}
                    onCheckedChange={(checked) =>
                      field.onChange(checked ? 1 : 0)
                    }
                    disabled={isLoading}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel className="text-sm font-medium">
                    <Gift className="inline w-4 h-4 mr-2" />
                    Enable Bonus Settings
                  </FormLabel>
                  <FormDescription className="text-xs text-muted-foreground">
                    Enable bonus settings for this agent
                  </FormDescription>
                </div>
              </FormItem>
            )}
          />

          {/* GTag Field */}
          <FormField
            control={form.control}
            name="gtag"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">
                  <Tag className="inline w-4 h-4 mr-2" />
                  GTag
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter GTag"
                    disabled={isLoading}
                    className="w-full"
                    aria-describedby="gtag-description"
                    maxLength={100}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="gtag-description"
                >
                  Enter GTag identifier (max 100 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Memo Field */}
          <FormField
            control={form.control}
            name="memo"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium">Memo</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Enter optional memo"
                    disabled={isLoading}
                    className="w-full"
                    autoComplete="off"
                    aria-describedby="memo-description"
                    maxLength={500}
                  />
                </FormControl>
                <FormDescription
                  className="text-xs text-muted-foreground"
                  id="memo-description"
                >
                  Optional memo or notes about this agent (max 500 characters)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Button
            type="submit"
            disabled={isLoading || !isValid}
            className="flex-1 sm:flex-none sm:min-w-[120px]"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {mode === "create" ? "Creating..." : "Updating..."}
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                {mode === "create" ? "Create Agent" : "Update Agent"}
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isLoading}
            className="flex-1 sm:flex-none sm:min-w-[100px]"
          >
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Dirty State Indicator */}
        {isDirty && !isLoading && (
          <div className="text-xs text-muted-foreground border-l-2 border-orange-400 pl-3 py-2 bg-orange-50 rounded-r">
            You have unsaved changes
          </div>
        )}
      </form>
    </Form>
  );

  if (showCard) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>
            {mode === "create" ? "Create New Agent" : "Edit Agent"}
          </CardTitle>
        </CardHeader>
        <CardContent>{formContent}</CardContent>
      </Card>
    );
  }

  return <div className={className}>{formContent}</div>;
}

export default FormComponent;
