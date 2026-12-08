"use client"
import React, {useState} from 'react';
import {FaHeart, FaRegHeart} from "react-icons/fa";
import {addFavorite, removeFavorite} from "@/app/lib/actions/memory-actions";
import toast from "react-hot-toast";
import Link from "next/link";
import {getSession} from "next-auth/react";

interface FavoriteButtonProps {
    memoryId: string;
    isFavoriteProp: boolean;
}

const FavoriteButton = ({memoryId, isFavoriteProp}: FavoriteButtonProps) => {
    const [isFavorite, setIsFavorite] = useState<boolean>(isFavoriteProp);
    const [isSaving, setIsSaving] = useState(false);

    const clickFavorite = async () => {
        setIsSaving(true);
        let toastId: string | undefined;
        try {
            if (!(await getSession())) {
                toast(<span>Please <Link href={"/login"} className={"underline font-semibold"}>sign in</Link> to add favorites</span>,
                    {id: "favorite-sign-in", icon: "❤️"});
                return;
            }
            if (isFavorite) {
                toastId = toast.loading("Removing from favorites...");
                await removeFavorite(memoryId);
                setIsFavorite(false);
                toast.success("Removed from favorites", {id: toastId, icon: "💔"});
            } else {
                toastId = toast.loading("Adding to favorites...");
                await addFavorite(memoryId);
                setIsFavorite(true);
                toast.success("Added to favorites", {id: toastId, icon: "❤️"});
            }
        } catch (error) {
            toast.error("Ooops..😱 Something went wrong, please try again", {id: toastId})
            console.log("Error while changing favorite: " + error);
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <button className={"group block"} onClick={clickFavorite} disabled={isSaving}
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}>
            {isFavorite ? (
                <FaHeart className="text-2xl text-red-500"/>
            ) : (
                <FaRegHeart className="text-2xl"/>
            )}
        </button>
    );
};

export default FavoriteButton;