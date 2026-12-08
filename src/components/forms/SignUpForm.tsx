"use client"
import React from 'react';
import * as z from "zod";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Field, FieldError, FieldGroup, FieldLabel, FieldSet} from "@/components/ui/field";
import {Input} from "@/components/ui/input";
import {signIn} from "next-auth/react"
import Link from "next/link";

const SignUpForm = () => {
        const formSchema = z.object({
            email: z.string().email("Sorry, it seems like your email address doesn't exist"),
            password: z
                .string()
                .min(8, "Sorry, your password is too short")
                .regex(/[@#$]/, "Must include @, # or $"),
            name: z.string().min(2, "Sorry, it seems you didn't include your name"),
            surname: z.string()
        })

        const form = useForm<z.infer<typeof formSchema>>({
            resolver: zodResolver(formSchema),
            defaultValues: {
                email: "",
                password: "",
                name: "",
                surname: ""
            }
        })

        const onSubmit = async (data: z.infer<typeof formSchema>) => {
            try {
                const reg = await fetch("/api/register", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: data.email,
                        password: data.password,
                        name: data.name,
                        surname: data.surname || undefined,
                    }),
                })
                if (reg.status === 409) {
                    form.setError("email", {message: "This email already has an account, please sign in instead"});
                    return;
                }
                if (!reg.ok) {
                    form.setError("root", {message: "Sorry, we couldn't create your account. Please try again"});
                    return;
                }
                const result = await signIn("credentials", {
                    email: data.email,
                    password: data.password,
                    redirect: false,
                });
                window.location.href = result?.ok && !result.error ? "/me" : "/login";
            } catch {
                form.setError("root", {message: "Something went wrong, please try again"});
            }
        }
        const {formState: {errors, isSubmitting}} = form;

        return (
            <>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldSet>
                        <FieldGroup>
                            <div className={"flex gap-x-3 justify-center"}>
                                <Field>
                                    <FieldLabel className={"font-inter font-semibold"}>your name</FieldLabel>
                                    <Input {...form.register("name")} className={"w-56"} placeholder={"John"} required/>
                                    {errors.name && <FieldError>{errors.name.message}</FieldError>}
                                </Field>
                                <Field>
                                    <FieldLabel className={"font-inter font-semibold"}>your surname</FieldLabel>
                                    <Input {...form.register("surname")} className={"w-56"} placeholder={"Doe"}/>
                                    {errors.surname && <FieldError>{errors.surname.message}</FieldError>}
                                </Field>
                            </div>
                            <div className={"flex gap-x-3"}>
                                <Field>
                                    <FieldLabel className={"font-inter font-semibold"}>your email</FieldLabel>
                                    <Input {...form.register("email")} className={"w-56"} autoComplete={"email"} placeholder="johndoe@example.com"
                                           required/>
                                    {errors.email && <FieldError>{errors.email.message}</FieldError>}
                                </Field>
                                <Field>
                                    <FieldLabel className={"font-inter font-semibold"}>your password</FieldLabel>
                                    <Input {...form.register("password")} type={"password"} autoComplete={"new-password"}
                                           className={"w-56"} placeholder={"••••••••"} required/>
                                    {errors.password && <FieldError>{errors.password.message}</FieldError>}
                                </Field>
                            </div>
                        </FieldGroup>
                    </FieldSet>
                    <div className={"flex flex-col items-center"}>
                        {errors.root && <FieldError className={"mt-5"}>{errors.root.message}</FieldError>}
                        <p className={"m-5 text-sm font-inter text-center"}> already registered?&nbsp;
                            <Link href={"/login"} className={"underline text-blue-700 font-semibold"}>
                                sign in</Link>
                        </p>
                        <button type={"submit"} disabled={isSubmitting}
                                className={"bg-brandLightgold hover:bg-amber-300 transition-colors text-brandCoffee font-inter font-semibold rounded-md p-2.5 disabled:opacity-60"}>
                            {isSubmitting ? "signing you up..." : "sign me up!"}
                        </button>
                    </div>
                </form>
            </>
        );
    }
;

export default SignUpForm;