<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useForm } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { toast } from "vue-sonner";
import { LoginSchema } from "@/schema/auth";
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
// You'll need to install iconsax-vue or use lucide-vue-next
// For now, I'll show you the structure - you can replace icons later

const showPassword = ref(false);
const router = useRouter();

const { handleSubmit, values } = useForm({
  validationSchema: toTypedSchema(LoginSchema),
  initialValues: {
    email: "",
    password: "",
    rememberMe: false,
  },
});

const onSubmit = handleSubmit((values) => {
  try {
    const usersData = localStorage.getItem("ticketapp_users");

    if (!usersData) {
      toast.error("No account found", {
        description: "Please sign up first.",
      });
      return;
    }

    const users: StoredUser[] = JSON.parse(usersData);
    const user = users.find((u: StoredUser) => u.email === values.email);

    if (!user) {
      toast.error("Invalid credentials", {
        description: "Email not found. Please check your email or sign up.",
      });
      return;
    }

    if (user.password !== values.password) {
      toast.error("Invalid credentials", {
        description: "Incorrect password. Please try again.",
      });
      return;
    }

    const sessionData = {
      id: user.id,
      fullname: user.fullname,
      email: user.email,
      token: `mock_token_${Date.now()}`,
      rememberMe: values.rememberMe,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("ticketapp_session", JSON.stringify(sessionData));

    toast.success("Login successful!", {
      description: `Welcome back, ${user.fullname}!`,
    });

    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  } catch (error) {
    toast.error("Login failed", {
      description: "Something went wrong. Please try again.",
    });
  }
});
</script>

<template>
  <div class="flex flex-col h-full justify-between">
    <div class="flex items-center justify-end gap-4 p-6">
      <span class="text-muted-foreground font-syne"
        >Don't have an account?</span
      >
      <RouterLink to="/signup">
        <Button
          variant="outline"
          class="bg-transparent text-base py-6 px-4 rounded-[15px] font-syne flex items-center font-semibold"
        >
          Get Started
          <!-- Replace with your icon component -->
          <span class="ml-2">→</span>
        </Button>
      </RouterLink>
    </div>

    <div class="flex flex-1 items-center justify-center px-6 py-12">
      <div class="w-full max-w-[520px] space-y-8">
        <div class="space-y-2">
          <h1 class="text-3xl md:text-4xl font-syne font-bold tracking-tight">
            Welcome Back
          </h1>
          <p class="text-muted-foreground font-sans text-base md:text-lg">
            Sign in to your workspace to continue.
          </p>
        </div>

        <form @submit="onSubmit" class="space-y-6 font-syne font-semibold">
          <FormField v-slot="{ componentField }" name="email">
            <FormItem>
              <FormLabel class="text-base">Email address</FormLabel>
              <FormControl>
                <div class="relative">
                  <!-- Replace with your icon component -->
                  <span
                    class="absolute left-7 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                    ></span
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
                  <!-- Replace with your icon component -->
                  <span
                    class="absolute left-7 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                    ></span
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

          <div class="flex items-center justify-between">
            <FormField v-slot="{ value, handleChange }" name="rememberMe">
              <FormItem class="flex items-center gap-2 space-y-0">
                <FormControl>
                  <Checkbox :checked="value" @update:checked="handleChange" />
                </FormControl>
                <FormLabel class="text-sm font-normal cursor-pointer"
                  >Keep me logged in</FormLabel
                >
              </FormItem>
            </FormField>
            <RouterLink
              to="/auth/forgot-password"
              class="text-sm underline hover:text-foreground"
            >
              Forgot password?
            </RouterLink>
          </div>

          <Button
            type="submit"
            class="w-full text-base h-16 py-6 px-8 md:px-10 rounded-[15px] font-syne font-semibold"
          >
            Sign In
          </Button>
        </form>
      </div>
    </div>
  </div>
</template>
