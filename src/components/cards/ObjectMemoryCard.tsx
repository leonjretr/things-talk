"use client"
import React, {useState} from 'react';
import Link from "next/link";
import FavoriteButton from "@/components/buttons/FavoriteButton";
import DeleteMemoryButton from "@/components/buttons/DeleteMemoryButton";

interface ObjectMemoryCardProps {
    title: string | null;
    description: string | null;
    memoryId: string;
    isFavorite: boolean;
    isOwner?: boolean;
    authorName?: string | null;
    authorSurname?: string | null;
    createdAt?: Date | null;
    emotions?: string | null;
}

const MAX_EMOTIONS = 3;

// "joy, nostalgia; warmth" -> ["joy", "nostalgia", "warmth"]
function splitEmotions(emotions?: string | null) {
    if (!emotions) return [];
    return emotions.split(/[,;\n]/).map(e => e.trim()).filter(Boolean);
}

// UTC keeps the server and browser output identical (no hydration mismatch)
function formatDate(date?: Date | null) {
    if (!date) return null;
    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    });
}

const ObjectMemoryCard = ({
                              title, description, memoryId, isFavorite, isOwner = false,
                              authorName, authorSurname, createdAt, emotions,
                          }: ObjectMemoryCardProps) => {
    const [isDeleted, setIsDeleted] = useState(false);

    if (isDeleted) {
        return null;
    }

    const author = [authorName, authorSurname].filter(Boolean).join(" ") || "anonymous";
    const date = formatDate(createdAt);
    const emotionList = splitEmotions(emotions);
    const shownEmotions = emotionList.slice(0, MAX_EMOTIONS);
    const hiddenCount = emotionList.length - shownEmotions.length;

    return (
        <div
            className={"flex justify-between items-start gap-4 w-full rounded-lg border-2 border-brandWalnut p-4 font-poppins"}>
            <Link href={`/memories/${memoryId}`} className={"flex-1 min-w-0"}>
                <div className={"font-semibold text-lg break-words"}>
                    {title}
                </div>
                <div className={"mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-brandWalnut/60"}>
                    <span className={"italic truncate max-w-full"}>by {author}</span>
                    {date && <>
                        <span aria-hidden className={"h-1 w-1 rounded-full bg-brandTangerine"}/>
                        <time dateTime={new Date(createdAt!).toISOString()}>{date}</time>
                    </>}
                </div>
                <div className={"mt-2 text-sm break-words line-clamp-3"}>
                    {description}
                </div>
                {shownEmotions.length > 0 && (
                    <div className={"mt-3 flex flex-wrap gap-1.5"}>
                        {shownEmotions.map((emotion, i) => (
                            <span key={i}
                                  title={emotion}
                                  className={"max-w-[10rem] truncate rounded-full bg-brandTangerine/15 px-2.5 py-0.5 text-xs text-brandWalnut"}>
                                {emotion}
                            </span>
                        ))}
                        {hiddenCount > 0 && (
                            <span className={"rounded-full px-1.5 py-0.5 text-xs text-brandWalnut/60"}>
                                +{hiddenCount}
                            </span>
                        )}
                    </div>
                    
                )}
            </Link>
            <div className={"shrink-0 flex flex-col items-center gap-3"}>
                <FavoriteButton memoryId={memoryId} isFavoriteProp={isFavorite}/>
                {isOwner && <DeleteMemoryButton memoryId={memoryId} onDeleted={() => setIsDeleted(true)}/>}
            </div>
        </div>
    );
};

export default ObjectMemoryCard;
