ALTER TABLE "favorite" DROP CONSTRAINT "favorite_memory_id_memory_id_fk";
--> statement-breakpoint
ALTER TABLE "favorite" ADD CONSTRAINT "favorite_memory_id_memory_id_fk" FOREIGN KEY ("memory_id") REFERENCES "public"."memory"("id") ON DELETE cascade ON UPDATE no action;