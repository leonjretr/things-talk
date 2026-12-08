CREATE TABLE "memory" (
	"id" uuid NOT NULL,
	"name" varchar(40),
	"emotion" text,
	"people" text,
	"description" text
);
--> statement-breakpoint
ALTER TABLE "memory" ADD CONSTRAINT "memory_id_user_id_fk" FOREIGN KEY ("id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;