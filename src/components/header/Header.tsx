import React from 'react';

export const dynamic = "force-dynamic"
import LoginButton from "@/components/buttons/LoginButton";
import SignUpButton from '../buttons/SignUpButton';
import Link from "next/link";
import {auth} from "@/app/lib/auth/server";
import ProfileButton from "@/components/buttons/ProfileButton";

const Header = async () => {
    const session = await auth();

    return (
        <div
            className={"grid grid-cols-12 items-center w-full h-20 px-4 py-4 bg-white text-brandCoffee border-b-2 border-solid border-brandCoffee"}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-y-1 sm:gap-x-6 col-span-3">
                <Link href={"/memories"}
                      className={"text-xs mob2:text-sm sm:text-base font-medium font-poppins italic hover:underline cursor-pointer "}>
                    stories
                </Link>
                <Link href={"/goals"}
                      className={"text-xs mob2:text-sm sm:text-base font-medium font-poppins italic hover:underline cursor-pointer "}>
                    project goals
                </Link>
            </div>
            <div className="flex justify-center items-center col-span-6">
                <button
                    className={"cursor-pointer justify-self-center"}>
                    <Link href={"/"} className={"flex flex-col justify-center items-center"}>
                        <div
                            className={"flex text-start font-poppins font-bold text-xl leading-tight sm:text-3xl"}>
                            things talk
                        </div>
                        <span className={"flex justify-center font-poppins italic text-xss sm:text-xs"}>
                             what&#39;s their language?
                        </span>
                    </Link>
                </button>
            </div>
            {
                session?.user?.name ? (
                        <div className={"flex sm:justify-end col-span-3"}><ProfileButton
                            name={session.user.name}/></div>) :
                    (
                        <div className="flex items-center justify-end gap-x-0.5 mob2:gap-x-1.5 sm:gap-x-3 col-span-3">
                            <LoginButton text={"login"}/>
                            <SignUpButton text={"sign up"}/>
                        </div>
                    )
            }
        </div>
    );
};

export default Header;

