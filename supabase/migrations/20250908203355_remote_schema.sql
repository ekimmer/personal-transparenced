-- Extended schema migration
-- This file contains additional tables and configurations

-- Create sequence for audit_logs
create sequence if not exists "public"."audit_logs_id_seq";

-- Create audit_logs table with proper structure
create table if not exists "public"."audit_logs" (
    "id" bigint not null default nextval('audit_logs_id_seq'::regclass),
    "user_id" uuid,
    "action" text not null,
    "description" text,
    "created_at" timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create indexes
create index if not exists "idx_audit_logs_user_created" on "public"."audit_logs" using btree ("user_id", "created_at" desc);

-- Add constraints
alter table "public"."audit_logs" add constraint "audit_logs_pkey" primary key ("id");
alter table "public"."audit_logs" add constraint "audit_logs_user_id_fkey" foreign key ("user_id") references "auth"."users"("id") on delete set null;

-- Grant permissions
grant delete on table "public"."audit_logs" to "anon";
grant insert on table "public"."audit_logs" to "anon";
grant references on table "public"."audit_logs" to "anon";
grant select on table "public"."audit_logs" to "anon";
grant trigger on table "public"."audit_logs" to "anon";
grant truncate on table "public"."audit_logs" to "anon";
grant update on table "public"."audit_logs" to "anon";

grant delete on table "public"."audit_logs" to "authenticated";
grant insert on table "public"."audit_logs" to "authenticated";
grant references on table "public"."audit_logs" to "authenticated";
grant select on table "public"."audit_logs" to "authenticated";
grant trigger on table "public"."audit_logs" to "authenticated";
grant truncate on table "public"."audit_logs" to "authenticated";
grant update on table "public"."audit_logs" to "authenticated";

grant delete on table "public"."audit_logs" to "service_role";
grant insert on table "public"."audit_logs" to "service_role";
grant references on table "public"."audit_logs" to "service_role";
grant select on table "public"."audit_logs" to "service_role";
grant trigger on table "public"."audit_logs" to "service_role";
grant truncate on table "public"."audit_logs" to "service_role";
grant update on table "public"."audit_logs" to "service_role";
