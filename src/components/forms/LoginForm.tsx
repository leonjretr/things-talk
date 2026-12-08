"use client"
import React, {useState} from 'react';
import {Field, FieldError, FieldGroup, FieldLabel, FieldSet} from "@/components/ui/field";
import {Input} from "@/components/ui/input";
import * as z from "zod";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import Link from "next/link";
import {signIn} from "next-auth/react";

interface LoginFormProps {
    initialError?: string;
}

const LoginForm = ({initialError}: LoginFormProps) => {
    const [formError, setFormError] = useState(initialError);

    const formSchema = z.object({
        email: z
            .string().email("Sorry, it seems like your email address doesn't exist"),
        password: z
            .string()
            .min(8, "Sorry, your password is too short")
            .regex(/[@#$]/, "Must include @, # or $"),
    })

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        setFormError(undefined);
        try {
            const result = await signIn("credentials", {
                email: data.email,
                password: data.password,
                redirect: false,
            });
            if (result?.ok && !result.error) {
                window.location.href = "/me";
                return;
            }
            setFormError(result?.error === "CredentialsSignin"
                ? "Wrong email or password"
                : "Something went wrong, please try again");
        } catch {
            setFormError("Something went wrong, please try again");
        }
    }

    const {formState: {errors, isSubmitting}} = form;

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full"
        >
            <FieldSet>
                <FieldGroup className="space-y-4">
                    <Field className="w-full md:w-72">
                        <FieldLabel className="font-inter font-semibold">
                            your email
                        </FieldLabel>
                        <Input {...form.register("email")} autoComplete="email" placeholder="johndoe@example.com" />
                        {errors.email && (
                            <FieldError>{errors.email.message}</FieldError>
                        )}
                    </Field>

                    <Field className="w-full md:w-72">
                        <FieldLabel className="font-inter font-semibold">
                            your password
                        </FieldLabel>

                        <Input
                            {...form.register("password")}
                            type="password"
                            autoComplete="current-password"
                            placeholder="••••••••"
                        />

                        {errors.password && (
                            <FieldError>{errors.password.message}</FieldError>
                        )}
                    </Field>

                </FieldGroup>
            </FieldSet>

            {formError && <FieldError className="mt-5 md:max-w-72">{formError}</FieldError>}

            <p className="text-sm font-inter mt-5 text-center md:text-left">
                not registered?{" "}
                <Link
                    href="/sign-up"
                    className="underline text-blue-700 font-semibold"
                >
                    create an account
                </Link>
            </p>

            <div className="flex justify-center mt-5">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-brandLightgold hover:bg-amber-300 transition-colors text-brandCoffee font-inter font-semibold rounded-md px-6 py-2.5 disabled:opacity-60"
                >
                    {isSubmitting ? "signing in..." : "sign in!"}
                </button>
            </div>
        </form>
    );
};

export default LoginForm;