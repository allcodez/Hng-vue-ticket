<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { toast } from "vue-sonner";
import { SignupSchema } from "@/schema/auth";
import type { StoredUser } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const showPassword = ref(false);
const router = useRouter();

const { handleSubmit } = useForm({
  validationSchema: toTypedSchema(SignupSchema),
  initialValues: {
    fullname: "",
    email: "",
    password: "",
    agreeToTerms: false,
  },
});

const onSubmit = handleSubmit((values) => {
  console.log('Form submitted with values:', values) // Add this
  try {
    const usersData = localStorage.getItem("ticketapp_users");
    const users: StoredUser[] = usersData ? JSON.parse(usersData) : [];

    const existingUser = users.find(
      (u: StoredUser) => u.email === values.email
    );
    if (existingUser) {
      toast.error("Email already registered", {
        description: "Please use a different email or log in.",
      });
      return;
    }

    const newUser = {
      id: `user_${Date.now()}`,
      fullname: values.fullname,
      email: values.email,
      password: values.password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem("ticketapp_users", JSON.stringify(users));

    const sessionData = {
      id: newUser.id,
      fullname: newUser.fullname,
      email: newUser.email,
      token: `mock_token_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("ticketapp_session", JSON.stringify(sessionData));

    toast.success("Account created successfully!", {
      description: "Welcome to Ticket Management App",
    });

    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  } catch (error) {
    console.error('Form submission error:', error) // Add this
    toast.error("Registration failed", {
      description: "Something went wrong. Please try again.",
    });
  }
}, (errors) => {
  console.log('Form validation errors:', errors) // Add this to see validation errors
})
</script>

<template>
  <div class="flex flex-col h-full justify-between">
    <div class="flex items-center justify-end gap-4 p-6">
      <span class="text-muted-foreground font-syne"
        >Already have an account?</span
      >
      <RouterLink to="/auth/login">
        <Button
          variant="outline"
          class="bg-transparent text-base py-6 px-4 border-0 font-syne flex items-center font-semibold"
        >
          Sign In
          <span class="ml-2">→</span>
        </Button>
      </RouterLink>
    </div>

    <div class="flex flex-1 items-center justify-center px-6 py-12">
      <div class="w-full max-w-[520px] space-y-8">
        <div class="space-y-2">
          <h1 class="text-3xl md:text-4xl font-syne font-bold tracking-tight">
            Get Started
          </h1>
          <p class="text-muted-foreground font-sans text-base md:text-lg">
            Create your account to start managing tickets.
          </p>
        </div>

        <form @submit="onSubmit" class="space-y-6 font-syne font-semibold">
          <FormField v-slot="{ componentField }" name="fullname">
            <FormItem>
              <FormLabel class="text-base">Full Name</FormLabel>
              <FormControl>
                <div class="relative">
                  <span
                    class="absolute left-7 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                    >👤</span
                  >
                  <Input
                    type="text"
                    placeholder="Enter your full name"
                    class="pl-15 py-6 rounded-[18px] font-sans font-medium"
                    v-bind="componentField"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <FormField v-slot="{ componentField }" name="email">
            <FormItem>
              <FormLabel class="text-base">Email address</FormLabel>
              <FormControl>
                <div class="relative">
                  <span
                    class="absolute left-7 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                    >📧</span
                  >
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    class="pl-15 py-6 rounded-[18px] font-sans font-medium"
                    v-bind="componentField"
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

          <FormField v-slot="{ componentField }" name="password">
            <FormItem>
              <FormLabel class="text-base">Password</FormLabel>
              <FormControl>
                <div class="relative">
                  <span
                    class="absolute left-7 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                    >🔒</span
                  >
                  <Input
                    :type="showPassword ? 'text' : 'password'"
                    placeholder="• • • • • • • •"
                    class="pl-15 py-6 rounded-[18px] font-sans font-medium"
                    v-bind="componentField"
                  />
                  <button
                    type="button"
                    @click="showPassword = !showPassword"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <span class="h-5 w-5">{{
                      showPassword ? "👁️" : "🙈"
                    }}</span>
                  </button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          </FormField>

<FormField v-slot="{ value, handleChange }" name="agreeToTerms">
  <FormItem class="flex flex-row items-start gap-2 space-y-0">
    <FormControl>
      <input
        type="checkbox"
        :checked="value"
        @change="handleChange($event.target.checked)"
        class="mt-1 h-4 w-4 rounded border-gray-300"
      />
    </FormControl>
    <div class="grid gap-1.5 leading-none">
      <FormLabel class="text-sm font-normal cursor-pointer leading-relaxed">
        I agree to the
        <RouterLink to="/terms" class="underline hover:text-foreground">
          Terms and Conditions
        </RouterLink>
        and
        <RouterLink to="/privacy" class="underline hover:text-foreground">
          Privacy Policy
        </RouterLink>
      </FormLabel>
      <FormMessage />
    </div>
  </FormItem>
</FormField>

          <Button
            type="submit"
            class="w-full text-base h-16 py-6 px-8 md:px-10 rounded-[15px] font-syne font-semibold"
          >
            Create Account
          </Button>
        </form>
      </div>
    </div>
  </div>
</template>