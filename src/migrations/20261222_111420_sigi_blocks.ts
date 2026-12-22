import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_sigi_hero_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum_pages_blocks_sigi_hero_cards_tone" AS ENUM('sky', 'lavender', 'cyan', 'peach', 'white');
  CREATE TYPE "public"."enum_pages_blocks_sigi_hero_variant" AS ENUM('home', 'ats', 'hr', 'mobile', 'center');
  CREATE TYPE "public"."enum_pages_blocks_sigi_hero_tone" AS ENUM('sky', 'lavender', 'cyan', 'peach', 'white');
  CREATE TYPE "public"."enum_pages_blocks_sigi_cards_items_tone" AS ENUM('sky', 'lavender', 'cyan', 'peach', 'white');
  CREATE TYPE "public"."enum_pages_blocks_sigi_cards_variant" AS ENUM('stats', 'products', 'services');
  CREATE TYPE "public"."enum_pages_blocks_sigi_cards_tone" AS ENUM('white', 'cyan', 'sky');
  CREATE TYPE "public"."enum_pages_blocks_sigi_story_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum_pages_blocks_sigi_flow_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum_pages_blocks_sigi_phones_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum_pages_blocks_sigi_cases_items_visual" AS ENUM('card', 'phone', 'tsunami', 'redflags', 'preset', 'tier', 'bgc', 'queue');
  CREATE TYPE "public"."enum_pages_blocks_sigi_cases_tone" AS ENUM('sky', 'lavender', 'cyan');
  CREATE TYPE "public"."enum_pages_blocks_sigi_plans_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum_pages_blocks_sigi_estimate_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum_pages_blocks_sigi_cta_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_hero_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_hero_cards_tone" AS ENUM('sky', 'lavender', 'cyan', 'peach', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_hero_variant" AS ENUM('home', 'ats', 'hr', 'mobile', 'center');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_hero_tone" AS ENUM('sky', 'lavender', 'cyan', 'peach', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_cards_items_tone" AS ENUM('sky', 'lavender', 'cyan', 'peach', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_cards_variant" AS ENUM('stats', 'products', 'services');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_cards_tone" AS ENUM('white', 'cyan', 'sky');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_story_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_flow_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_phones_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_cases_items_visual" AS ENUM('card', 'phone', 'tsunami', 'redflags', 'preset', 'tier', 'bgc', 'queue');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_cases_tone" AS ENUM('sky', 'lavender', 'cyan');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_plans_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_estimate_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TYPE "public"."enum__pages_v_blocks_sigi_cta_buttons_style" AS ENUM('fill', 'stroke');
  CREATE TABLE "pages_blocks_sigi_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum_pages_blocks_sigi_hero_buttons_style" DEFAULT 'fill'
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_pills_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_images_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_sigi_hero_cards_tone" DEFAULT 'sky'
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_cards_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_sigi_hero_variant" DEFAULT 'home',
  	"tone" "enum_pages_blocks_sigi_hero_tone" DEFAULT 'sky',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_hero_locales" (
  	"eyebrow" varchar,
  	"title_line_one" varchar,
  	"title_line_two" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"tone" "enum_pages_blocks_sigi_cards_items_tone" DEFAULT 'sky'
  );
  
  CREATE TABLE "pages_blocks_sigi_cards_items_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"note" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_sigi_cards_variant" DEFAULT 'stats',
  	"tone" "enum_pages_blocks_sigi_cards_tone" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_cards_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_story_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_story_steps_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_story_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum_pages_blocks_sigi_story_buttons_style" DEFAULT 'fill'
  );
  
  CREATE TABLE "pages_blocks_sigi_story_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_story_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_steps_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_rows_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_rows_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum_pages_blocks_sigi_flow_buttons_style" DEFAULT 'fill'
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_flow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_flow_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_phones_items_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_phones_items_list_locales" (
  	"title" varchar,
  	"meta" varchar,
  	"badge" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_phones_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_sigi_phones_items_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"problem" varchar,
  	"solution" varchar,
  	"case_study" varchar,
  	"list_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_phones_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum_pages_blocks_sigi_phones_buttons_style" DEFAULT 'fill'
  );
  
  CREATE TABLE "pages_blocks_sigi_phones_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_phones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_phones_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cases_items_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cases_items_features_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cases_items_card_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cases_items_card_items_locales" (
  	"title" varchar,
  	"meta" varchar,
  	"badge" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visual" "enum_pages_blocks_sigi_cases_items_visual" DEFAULT 'card',
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_sigi_cases_items_locales" (
  	"audience" varchar,
  	"problem_title" varchar,
  	"problem" varchar,
  	"benefit_title" varchar,
  	"benefit" varchar,
  	"feature_title" varchar,
  	"card_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_sigi_cases_tone" DEFAULT 'sky',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_cases_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"product_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_plans_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_plans_plans_features_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_plans_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"is_highlighted" boolean
  );
  
  CREATE TABLE "pages_blocks_sigi_plans_plans_locales" (
  	"name" varchar,
  	"badge" varchar,
  	"price" varchar,
  	"unit" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_plans_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum_pages_blocks_sigi_plans_buttons_style" DEFAULT 'fill'
  );
  
  CREATE TABLE "pages_blocks_sigi_plans_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_plans_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"footnote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_estimate_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"monthly_per_employee" numeric
  );
  
  CREATE TABLE "pages_blocks_sigi_estimate_plans_locales" (
  	"name" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_estimate_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum_pages_blocks_sigi_estimate_buttons_style" DEFAULT 'fill'
  );
  
  CREATE TABLE "pages_blocks_sigi_estimate_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_estimate_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_compare_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_compare_columns_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_compare_groups_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_compare_groups_rows_locales" (
  	"feature" varchar,
  	"first" varchar,
  	"second" varchar,
  	"third" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_compare_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_compare_groups_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_compare_locales" (
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum_pages_blocks_sigi_cta_buttons_style" DEFAULT 'fill'
  );
  
  CREATE TABLE "pages_blocks_sigi_cta_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_sigi_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sigi_cta_locales" (
  	"eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"whatsapp_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_sigi_hero_buttons_style" DEFAULT 'fill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_pills_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_images_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_sigi_hero_cards_tone" DEFAULT 'sky',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_cards_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_sigi_hero_variant" DEFAULT 'home',
  	"tone" "enum__pages_v_blocks_sigi_hero_tone" DEFAULT 'sky',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_hero_locales" (
  	"eyebrow" varchar,
  	"title_line_one" varchar,
  	"title_line_two" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cards_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"tone" "enum__pages_v_blocks_sigi_cards_items_tone" DEFAULT 'sky',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cards_items_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"note" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_sigi_cards_variant" DEFAULT 'stats',
  	"tone" "enum__pages_v_blocks_sigi_cards_tone" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cards_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_story_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_story_steps_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_story_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_sigi_story_buttons_style" DEFAULT 'fill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_story_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_story_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_steps_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_rows_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_rows_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_sigi_flow_buttons_style" DEFAULT 'fill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_flow_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones_items_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones_items_list_locales" (
  	"title" varchar,
  	"meta" varchar,
  	"badge" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones_items_locales" (
  	"eyebrow" varchar,
  	"title" varchar,
  	"problem" varchar,
  	"solution" varchar,
  	"case_study" varchar,
  	"list_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_sigi_phones_buttons_style" DEFAULT 'fill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_phones_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases_items_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases_items_features_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases_items_card_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases_items_card_items_locales" (
  	"title" varchar,
  	"meta" varchar,
  	"badge" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visual" "enum__pages_v_blocks_sigi_cases_items_visual" DEFAULT 'card',
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases_items_locales" (
  	"audience" varchar,
  	"problem_title" varchar,
  	"problem" varchar,
  	"benefit_title" varchar,
  	"benefit" varchar,
  	"feature_title" varchar,
  	"card_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_sigi_cases_tone" DEFAULT 'sky',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cases_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"product_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans_plans_features_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"is_highlighted" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans_plans_locales" (
  	"name" varchar,
  	"badge" varchar,
  	"price" varchar,
  	"unit" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_sigi_plans_buttons_style" DEFAULT 'fill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_plans_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"footnote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_estimate_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"monthly_per_employee" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_estimate_plans_locales" (
  	"name" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_estimate_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_sigi_estimate_buttons_style" DEFAULT 'fill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_estimate_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_estimate" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_estimate_locales" (
  	"anchor" varchar,
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare_columns_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare_groups_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare_groups_rows_locales" (
  	"feature" varchar,
  	"first" varchar,
  	"second" varchar,
  	"third" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare_groups_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_compare_locales" (
  	"header_eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cta_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"style" "enum__pages_v_blocks_sigi_cta_buttons_style" DEFAULT 'fill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cta_buttons_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sigi_cta_locales" (
  	"eyebrow" varchar,
  	"header_title" varchar,
  	"header_description" varchar,
  	"whatsapp_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "site_settings" ALTER COLUMN "email_notifications_from_name" SET DEFAULT 'Sigi Website';
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_email_notifications_from_name" SET DEFAULT 'Sigi Website';
  ALTER TABLE "pages_blocks_sigi_hero_buttons" ADD CONSTRAINT "pages_blocks_sigi_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_buttons_locales" ADD CONSTRAINT "pages_blocks_sigi_hero_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_pills" ADD CONSTRAINT "pages_blocks_sigi_hero_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_pills_locales" ADD CONSTRAINT "pages_blocks_sigi_hero_pills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero_pills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_images" ADD CONSTRAINT "pages_blocks_sigi_hero_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_images" ADD CONSTRAINT "pages_blocks_sigi_hero_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_images_locales" ADD CONSTRAINT "pages_blocks_sigi_hero_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_cards" ADD CONSTRAINT "pages_blocks_sigi_hero_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_cards_locales" ADD CONSTRAINT "pages_blocks_sigi_hero_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero" ADD CONSTRAINT "pages_blocks_sigi_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_hero_locales" ADD CONSTRAINT "pages_blocks_sigi_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cards_items" ADD CONSTRAINT "pages_blocks_sigi_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cards_items_locales" ADD CONSTRAINT "pages_blocks_sigi_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cards" ADD CONSTRAINT "pages_blocks_sigi_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cards_locales" ADD CONSTRAINT "pages_blocks_sigi_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_story_steps" ADD CONSTRAINT "pages_blocks_sigi_story_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_story_steps_locales" ADD CONSTRAINT "pages_blocks_sigi_story_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_story_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_story_buttons" ADD CONSTRAINT "pages_blocks_sigi_story_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_story_buttons_locales" ADD CONSTRAINT "pages_blocks_sigi_story_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_story_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_story" ADD CONSTRAINT "pages_blocks_sigi_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_story_locales" ADD CONSTRAINT "pages_blocks_sigi_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_steps" ADD CONSTRAINT "pages_blocks_sigi_flow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_steps_locales" ADD CONSTRAINT "pages_blocks_sigi_flow_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_rows_items" ADD CONSTRAINT "pages_blocks_sigi_flow_rows_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_rows_items_locales" ADD CONSTRAINT "pages_blocks_sigi_flow_rows_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow_rows_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_rows" ADD CONSTRAINT "pages_blocks_sigi_flow_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_buttons" ADD CONSTRAINT "pages_blocks_sigi_flow_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_buttons_locales" ADD CONSTRAINT "pages_blocks_sigi_flow_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow" ADD CONSTRAINT "pages_blocks_sigi_flow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_flow_locales" ADD CONSTRAINT "pages_blocks_sigi_flow_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_items_list" ADD CONSTRAINT "pages_blocks_sigi_phones_items_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_phones_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_items_list_locales" ADD CONSTRAINT "pages_blocks_sigi_phones_items_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_phones_items_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_items" ADD CONSTRAINT "pages_blocks_sigi_phones_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_items" ADD CONSTRAINT "pages_blocks_sigi_phones_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_phones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_items_locales" ADD CONSTRAINT "pages_blocks_sigi_phones_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_phones_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_buttons" ADD CONSTRAINT "pages_blocks_sigi_phones_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_phones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_buttons_locales" ADD CONSTRAINT "pages_blocks_sigi_phones_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_phones_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones" ADD CONSTRAINT "pages_blocks_sigi_phones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_phones_locales" ADD CONSTRAINT "pages_blocks_sigi_phones_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_phones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_items_features" ADD CONSTRAINT "pages_blocks_sigi_cases_items_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cases_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_items_features_locales" ADD CONSTRAINT "pages_blocks_sigi_cases_items_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cases_items_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_items_card_items" ADD CONSTRAINT "pages_blocks_sigi_cases_items_card_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cases_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_items_card_items_locales" ADD CONSTRAINT "pages_blocks_sigi_cases_items_card_items_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cases_items_card_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_items" ADD CONSTRAINT "pages_blocks_sigi_cases_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_items" ADD CONSTRAINT "pages_blocks_sigi_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_items_locales" ADD CONSTRAINT "pages_blocks_sigi_cases_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cases_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases" ADD CONSTRAINT "pages_blocks_sigi_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cases_locales" ADD CONSTRAINT "pages_blocks_sigi_cases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans_plans_features" ADD CONSTRAINT "pages_blocks_sigi_plans_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_plans_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans_plans_features_locales" ADD CONSTRAINT "pages_blocks_sigi_plans_plans_features_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_plans_plans_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans_plans" ADD CONSTRAINT "pages_blocks_sigi_plans_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans_plans_locales" ADD CONSTRAINT "pages_blocks_sigi_plans_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_plans_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans_buttons" ADD CONSTRAINT "pages_blocks_sigi_plans_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans_buttons_locales" ADD CONSTRAINT "pages_blocks_sigi_plans_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_plans_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans" ADD CONSTRAINT "pages_blocks_sigi_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_plans_locales" ADD CONSTRAINT "pages_blocks_sigi_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_estimate_plans" ADD CONSTRAINT "pages_blocks_sigi_estimate_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_estimate"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_estimate_plans_locales" ADD CONSTRAINT "pages_blocks_sigi_estimate_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_estimate_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_estimate_buttons" ADD CONSTRAINT "pages_blocks_sigi_estimate_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_estimate"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_estimate_buttons_locales" ADD CONSTRAINT "pages_blocks_sigi_estimate_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_estimate_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_estimate" ADD CONSTRAINT "pages_blocks_sigi_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_estimate_locales" ADD CONSTRAINT "pages_blocks_sigi_estimate_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_estimate"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare_columns" ADD CONSTRAINT "pages_blocks_sigi_compare_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare_columns_locales" ADD CONSTRAINT "pages_blocks_sigi_compare_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_compare_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare_groups_rows" ADD CONSTRAINT "pages_blocks_sigi_compare_groups_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_compare_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare_groups_rows_locales" ADD CONSTRAINT "pages_blocks_sigi_compare_groups_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_compare_groups_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare_groups" ADD CONSTRAINT "pages_blocks_sigi_compare_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare_groups_locales" ADD CONSTRAINT "pages_blocks_sigi_compare_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_compare_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare" ADD CONSTRAINT "pages_blocks_sigi_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_compare_locales" ADD CONSTRAINT "pages_blocks_sigi_compare_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cta_buttons" ADD CONSTRAINT "pages_blocks_sigi_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cta_buttons_locales" ADD CONSTRAINT "pages_blocks_sigi_cta_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cta_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cta" ADD CONSTRAINT "pages_blocks_sigi_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sigi_cta_locales" ADD CONSTRAINT "pages_blocks_sigi_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sigi_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_buttons" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_pills" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_pills_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_pills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero_pills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_images" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_images" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_images_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_cards" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_cards_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_hero_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cards_items" ADD CONSTRAINT "_pages_v_blocks_sigi_cards_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cards_items_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cards_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cards_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cards" ADD CONSTRAINT "_pages_v_blocks_sigi_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cards_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_story_steps" ADD CONSTRAINT "_pages_v_blocks_sigi_story_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_story_steps_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_story_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_story_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_story_buttons" ADD CONSTRAINT "_pages_v_blocks_sigi_story_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_story_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_story_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_story_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_story" ADD CONSTRAINT "_pages_v_blocks_sigi_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_story_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_steps" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_steps_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_rows_items" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_rows_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_rows_items_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_rows_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow_rows_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_rows" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_buttons" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_flow_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_flow_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_flow"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items_list" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_items_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_phones_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items_list_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_items_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_phones_items_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_phones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_phones_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_buttons" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_phones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_phones_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_phones_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_phones_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_phones"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_features" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_items_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cases_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_features_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_items_features_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cases_items_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_card_items" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_items_card_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cases_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_card_items_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_items_card_items_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cases_items_card_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cases_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cases_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cases_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans_features" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_plans_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans_features_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_plans_features_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_plans_plans_features"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_plans_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans_buttons" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_plans_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_plans_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_plans" ADD CONSTRAINT "_pages_v_blocks_sigi_estimate_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_estimate"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_plans_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_estimate_plans_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_estimate_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_buttons" ADD CONSTRAINT "_pages_v_blocks_sigi_estimate_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_estimate"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_estimate_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_estimate_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_estimate" ADD CONSTRAINT "_pages_v_blocks_sigi_estimate_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_estimate_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_estimate"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare_columns" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare_columns_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_compare_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups_rows" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_groups_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_compare_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups_rows_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_groups_rows_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_compare_groups_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_compare_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_compare_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_compare_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_compare"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cta_buttons" ADD CONSTRAINT "_pages_v_blocks_sigi_cta_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cta_buttons_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cta_buttons_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cta_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cta" ADD CONSTRAINT "_pages_v_blocks_sigi_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sigi_cta_locales" ADD CONSTRAINT "_pages_v_blocks_sigi_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sigi_cta"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_sigi_hero_buttons_order_idx" ON "pages_blocks_sigi_hero_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_hero_buttons_parent_id_idx" ON "pages_blocks_sigi_hero_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_hero_buttons_locales_locale_parent_id_uniq" ON "pages_blocks_sigi_hero_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_hero_pills_order_idx" ON "pages_blocks_sigi_hero_pills" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_hero_pills_parent_id_idx" ON "pages_blocks_sigi_hero_pills" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_hero_pills_locales_locale_parent_id_unique" ON "pages_blocks_sigi_hero_pills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_hero_images_order_idx" ON "pages_blocks_sigi_hero_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_hero_images_parent_id_idx" ON "pages_blocks_sigi_hero_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_hero_images_image_idx" ON "pages_blocks_sigi_hero_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_hero_images_locales_locale_parent_id_uniqu" ON "pages_blocks_sigi_hero_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_hero_cards_order_idx" ON "pages_blocks_sigi_hero_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_hero_cards_parent_id_idx" ON "pages_blocks_sigi_hero_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_hero_cards_locales_locale_parent_id_unique" ON "pages_blocks_sigi_hero_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_hero_order_idx" ON "pages_blocks_sigi_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_hero_parent_id_idx" ON "pages_blocks_sigi_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_hero_path_idx" ON "pages_blocks_sigi_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_hero_locales_locale_parent_id_unique" ON "pages_blocks_sigi_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cards_items_order_idx" ON "pages_blocks_sigi_cards_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cards_items_parent_id_idx" ON "pages_blocks_sigi_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cards_items_locales_locale_parent_id_uniqu" ON "pages_blocks_sigi_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cards_order_idx" ON "pages_blocks_sigi_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cards_parent_id_idx" ON "pages_blocks_sigi_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_cards_path_idx" ON "pages_blocks_sigi_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cards_locales_locale_parent_id_unique" ON "pages_blocks_sigi_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_story_steps_order_idx" ON "pages_blocks_sigi_story_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_story_steps_parent_id_idx" ON "pages_blocks_sigi_story_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_story_steps_locales_locale_parent_id_uniqu" ON "pages_blocks_sigi_story_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_story_buttons_order_idx" ON "pages_blocks_sigi_story_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_story_buttons_parent_id_idx" ON "pages_blocks_sigi_story_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_story_buttons_locales_locale_parent_id_uni" ON "pages_blocks_sigi_story_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_story_order_idx" ON "pages_blocks_sigi_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_story_parent_id_idx" ON "pages_blocks_sigi_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_story_path_idx" ON "pages_blocks_sigi_story" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_story_locales_locale_parent_id_unique" ON "pages_blocks_sigi_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_flow_steps_order_idx" ON "pages_blocks_sigi_flow_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_flow_steps_parent_id_idx" ON "pages_blocks_sigi_flow_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_flow_steps_locales_locale_parent_id_unique" ON "pages_blocks_sigi_flow_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_flow_rows_items_order_idx" ON "pages_blocks_sigi_flow_rows_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_flow_rows_items_parent_id_idx" ON "pages_blocks_sigi_flow_rows_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_flow_rows_items_locales_locale_parent_id_u" ON "pages_blocks_sigi_flow_rows_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_flow_rows_order_idx" ON "pages_blocks_sigi_flow_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_flow_rows_parent_id_idx" ON "pages_blocks_sigi_flow_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_flow_buttons_order_idx" ON "pages_blocks_sigi_flow_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_flow_buttons_parent_id_idx" ON "pages_blocks_sigi_flow_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_flow_buttons_locales_locale_parent_id_uniq" ON "pages_blocks_sigi_flow_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_flow_order_idx" ON "pages_blocks_sigi_flow" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_flow_parent_id_idx" ON "pages_blocks_sigi_flow" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_flow_path_idx" ON "pages_blocks_sigi_flow" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_flow_locales_locale_parent_id_unique" ON "pages_blocks_sigi_flow_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_phones_items_list_order_idx" ON "pages_blocks_sigi_phones_items_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_phones_items_list_parent_id_idx" ON "pages_blocks_sigi_phones_items_list" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_phones_items_list_locales_locale_parent_id" ON "pages_blocks_sigi_phones_items_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_phones_items_order_idx" ON "pages_blocks_sigi_phones_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_phones_items_parent_id_idx" ON "pages_blocks_sigi_phones_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_phones_items_image_idx" ON "pages_blocks_sigi_phones_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_phones_items_locales_locale_parent_id_uniq" ON "pages_blocks_sigi_phones_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_phones_buttons_order_idx" ON "pages_blocks_sigi_phones_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_phones_buttons_parent_id_idx" ON "pages_blocks_sigi_phones_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_phones_buttons_locales_locale_parent_id_un" ON "pages_blocks_sigi_phones_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_phones_order_idx" ON "pages_blocks_sigi_phones" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_phones_parent_id_idx" ON "pages_blocks_sigi_phones" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_phones_path_idx" ON "pages_blocks_sigi_phones" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_phones_locales_locale_parent_id_unique" ON "pages_blocks_sigi_phones_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cases_items_features_order_idx" ON "pages_blocks_sigi_cases_items_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cases_items_features_parent_id_idx" ON "pages_blocks_sigi_cases_items_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cases_items_features_locales_locale_parent" ON "pages_blocks_sigi_cases_items_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cases_items_card_items_order_idx" ON "pages_blocks_sigi_cases_items_card_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cases_items_card_items_parent_id_idx" ON "pages_blocks_sigi_cases_items_card_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cases_items_card_items_locales_locale_pare" ON "pages_blocks_sigi_cases_items_card_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cases_items_order_idx" ON "pages_blocks_sigi_cases_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cases_items_parent_id_idx" ON "pages_blocks_sigi_cases_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_cases_items_image_idx" ON "pages_blocks_sigi_cases_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cases_items_locales_locale_parent_id_uniqu" ON "pages_blocks_sigi_cases_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cases_order_idx" ON "pages_blocks_sigi_cases" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cases_parent_id_idx" ON "pages_blocks_sigi_cases" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_cases_path_idx" ON "pages_blocks_sigi_cases" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cases_locales_locale_parent_id_unique" ON "pages_blocks_sigi_cases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_plans_plans_features_order_idx" ON "pages_blocks_sigi_plans_plans_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_plans_plans_features_parent_id_idx" ON "pages_blocks_sigi_plans_plans_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_plans_plans_features_locales_locale_parent" ON "pages_blocks_sigi_plans_plans_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_plans_plans_order_idx" ON "pages_blocks_sigi_plans_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_plans_plans_parent_id_idx" ON "pages_blocks_sigi_plans_plans" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_plans_plans_locales_locale_parent_id_uniqu" ON "pages_blocks_sigi_plans_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_plans_buttons_order_idx" ON "pages_blocks_sigi_plans_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_plans_buttons_parent_id_idx" ON "pages_blocks_sigi_plans_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_plans_buttons_locales_locale_parent_id_uni" ON "pages_blocks_sigi_plans_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_plans_order_idx" ON "pages_blocks_sigi_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_plans_parent_id_idx" ON "pages_blocks_sigi_plans" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_plans_path_idx" ON "pages_blocks_sigi_plans" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_plans_locales_locale_parent_id_unique" ON "pages_blocks_sigi_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_estimate_plans_order_idx" ON "pages_blocks_sigi_estimate_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_estimate_plans_parent_id_idx" ON "pages_blocks_sigi_estimate_plans" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_estimate_plans_locales_locale_parent_id_un" ON "pages_blocks_sigi_estimate_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_estimate_buttons_order_idx" ON "pages_blocks_sigi_estimate_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_estimate_buttons_parent_id_idx" ON "pages_blocks_sigi_estimate_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_estimate_buttons_locales_locale_parent_id_" ON "pages_blocks_sigi_estimate_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_estimate_order_idx" ON "pages_blocks_sigi_estimate" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_estimate_parent_id_idx" ON "pages_blocks_sigi_estimate" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_estimate_path_idx" ON "pages_blocks_sigi_estimate" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_estimate_locales_locale_parent_id_unique" ON "pages_blocks_sigi_estimate_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_compare_columns_order_idx" ON "pages_blocks_sigi_compare_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_compare_columns_parent_id_idx" ON "pages_blocks_sigi_compare_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_compare_columns_locales_locale_parent_id_u" ON "pages_blocks_sigi_compare_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_compare_groups_rows_order_idx" ON "pages_blocks_sigi_compare_groups_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_compare_groups_rows_parent_id_idx" ON "pages_blocks_sigi_compare_groups_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_compare_groups_rows_locales_locale_parent_" ON "pages_blocks_sigi_compare_groups_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_compare_groups_order_idx" ON "pages_blocks_sigi_compare_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_compare_groups_parent_id_idx" ON "pages_blocks_sigi_compare_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_compare_groups_locales_locale_parent_id_un" ON "pages_blocks_sigi_compare_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_compare_order_idx" ON "pages_blocks_sigi_compare" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_compare_parent_id_idx" ON "pages_blocks_sigi_compare" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_compare_path_idx" ON "pages_blocks_sigi_compare" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_compare_locales_locale_parent_id_unique" ON "pages_blocks_sigi_compare_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cta_buttons_order_idx" ON "pages_blocks_sigi_cta_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cta_buttons_parent_id_idx" ON "pages_blocks_sigi_cta_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cta_buttons_locales_locale_parent_id_uniqu" ON "pages_blocks_sigi_cta_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_sigi_cta_order_idx" ON "pages_blocks_sigi_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_sigi_cta_parent_id_idx" ON "pages_blocks_sigi_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sigi_cta_path_idx" ON "pages_blocks_sigi_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_sigi_cta_locales_locale_parent_id_unique" ON "pages_blocks_sigi_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_hero_buttons_order_idx" ON "_pages_v_blocks_sigi_hero_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_hero_buttons_parent_id_idx" ON "_pages_v_blocks_sigi_hero_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_hero_buttons_locales_locale_parent_id_u" ON "_pages_v_blocks_sigi_hero_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_hero_pills_order_idx" ON "_pages_v_blocks_sigi_hero_pills" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_hero_pills_parent_id_idx" ON "_pages_v_blocks_sigi_hero_pills" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_hero_pills_locales_locale_parent_id_uni" ON "_pages_v_blocks_sigi_hero_pills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_hero_images_order_idx" ON "_pages_v_blocks_sigi_hero_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_hero_images_parent_id_idx" ON "_pages_v_blocks_sigi_hero_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_hero_images_image_idx" ON "_pages_v_blocks_sigi_hero_images" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_hero_images_locales_locale_parent_id_un" ON "_pages_v_blocks_sigi_hero_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_hero_cards_order_idx" ON "_pages_v_blocks_sigi_hero_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_hero_cards_parent_id_idx" ON "_pages_v_blocks_sigi_hero_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_hero_cards_locales_locale_parent_id_uni" ON "_pages_v_blocks_sigi_hero_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_hero_order_idx" ON "_pages_v_blocks_sigi_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_hero_parent_id_idx" ON "_pages_v_blocks_sigi_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_hero_path_idx" ON "_pages_v_blocks_sigi_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cards_items_order_idx" ON "_pages_v_blocks_sigi_cards_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cards_items_parent_id_idx" ON "_pages_v_blocks_sigi_cards_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cards_items_locales_locale_parent_id_un" ON "_pages_v_blocks_sigi_cards_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cards_order_idx" ON "_pages_v_blocks_sigi_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cards_parent_id_idx" ON "_pages_v_blocks_sigi_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cards_path_idx" ON "_pages_v_blocks_sigi_cards" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cards_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_story_steps_order_idx" ON "_pages_v_blocks_sigi_story_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_story_steps_parent_id_idx" ON "_pages_v_blocks_sigi_story_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_story_steps_locales_locale_parent_id_un" ON "_pages_v_blocks_sigi_story_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_story_buttons_order_idx" ON "_pages_v_blocks_sigi_story_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_story_buttons_parent_id_idx" ON "_pages_v_blocks_sigi_story_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_story_buttons_locales_locale_parent_id_" ON "_pages_v_blocks_sigi_story_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_story_order_idx" ON "_pages_v_blocks_sigi_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_story_parent_id_idx" ON "_pages_v_blocks_sigi_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_story_path_idx" ON "_pages_v_blocks_sigi_story" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_story_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_flow_steps_order_idx" ON "_pages_v_blocks_sigi_flow_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_flow_steps_parent_id_idx" ON "_pages_v_blocks_sigi_flow_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_flow_steps_locales_locale_parent_id_uni" ON "_pages_v_blocks_sigi_flow_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_flow_rows_items_order_idx" ON "_pages_v_blocks_sigi_flow_rows_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_flow_rows_items_parent_id_idx" ON "_pages_v_blocks_sigi_flow_rows_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_flow_rows_items_locales_locale_parent_i" ON "_pages_v_blocks_sigi_flow_rows_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_flow_rows_order_idx" ON "_pages_v_blocks_sigi_flow_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_flow_rows_parent_id_idx" ON "_pages_v_blocks_sigi_flow_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_flow_buttons_order_idx" ON "_pages_v_blocks_sigi_flow_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_flow_buttons_parent_id_idx" ON "_pages_v_blocks_sigi_flow_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_flow_buttons_locales_locale_parent_id_u" ON "_pages_v_blocks_sigi_flow_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_flow_order_idx" ON "_pages_v_blocks_sigi_flow" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_flow_parent_id_idx" ON "_pages_v_blocks_sigi_flow" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_flow_path_idx" ON "_pages_v_blocks_sigi_flow" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_flow_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_flow_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_phones_items_list_order_idx" ON "_pages_v_blocks_sigi_phones_items_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_phones_items_list_parent_id_idx" ON "_pages_v_blocks_sigi_phones_items_list" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_phones_items_list_locales_locale_parent" ON "_pages_v_blocks_sigi_phones_items_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_phones_items_order_idx" ON "_pages_v_blocks_sigi_phones_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_phones_items_parent_id_idx" ON "_pages_v_blocks_sigi_phones_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_phones_items_image_idx" ON "_pages_v_blocks_sigi_phones_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_phones_items_locales_locale_parent_id_u" ON "_pages_v_blocks_sigi_phones_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_phones_buttons_order_idx" ON "_pages_v_blocks_sigi_phones_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_phones_buttons_parent_id_idx" ON "_pages_v_blocks_sigi_phones_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_phones_buttons_locales_locale_parent_id" ON "_pages_v_blocks_sigi_phones_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_phones_order_idx" ON "_pages_v_blocks_sigi_phones" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_phones_parent_id_idx" ON "_pages_v_blocks_sigi_phones" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_phones_path_idx" ON "_pages_v_blocks_sigi_phones" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_phones_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_phones_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cases_items_features_order_idx" ON "_pages_v_blocks_sigi_cases_items_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cases_items_features_parent_id_idx" ON "_pages_v_blocks_sigi_cases_items_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cases_items_features_locales_locale_par" ON "_pages_v_blocks_sigi_cases_items_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cases_items_card_items_order_idx" ON "_pages_v_blocks_sigi_cases_items_card_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cases_items_card_items_parent_id_idx" ON "_pages_v_blocks_sigi_cases_items_card_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cases_items_card_items_locales_locale_p" ON "_pages_v_blocks_sigi_cases_items_card_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cases_items_order_idx" ON "_pages_v_blocks_sigi_cases_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cases_items_parent_id_idx" ON "_pages_v_blocks_sigi_cases_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cases_items_image_idx" ON "_pages_v_blocks_sigi_cases_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cases_items_locales_locale_parent_id_un" ON "_pages_v_blocks_sigi_cases_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cases_order_idx" ON "_pages_v_blocks_sigi_cases" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cases_parent_id_idx" ON "_pages_v_blocks_sigi_cases" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cases_path_idx" ON "_pages_v_blocks_sigi_cases" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cases_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_cases_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_plans_plans_features_order_idx" ON "_pages_v_blocks_sigi_plans_plans_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_plans_plans_features_parent_id_idx" ON "_pages_v_blocks_sigi_plans_plans_features" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_plans_plans_features_locales_locale_par" ON "_pages_v_blocks_sigi_plans_plans_features_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_plans_plans_order_idx" ON "_pages_v_blocks_sigi_plans_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_plans_plans_parent_id_idx" ON "_pages_v_blocks_sigi_plans_plans" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_plans_plans_locales_locale_parent_id_un" ON "_pages_v_blocks_sigi_plans_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_plans_buttons_order_idx" ON "_pages_v_blocks_sigi_plans_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_plans_buttons_parent_id_idx" ON "_pages_v_blocks_sigi_plans_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_plans_buttons_locales_locale_parent_id_" ON "_pages_v_blocks_sigi_plans_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_plans_order_idx" ON "_pages_v_blocks_sigi_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_plans_parent_id_idx" ON "_pages_v_blocks_sigi_plans" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_plans_path_idx" ON "_pages_v_blocks_sigi_plans" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_plans_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_estimate_plans_order_idx" ON "_pages_v_blocks_sigi_estimate_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_estimate_plans_parent_id_idx" ON "_pages_v_blocks_sigi_estimate_plans" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_estimate_plans_locales_locale_parent_id" ON "_pages_v_blocks_sigi_estimate_plans_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_estimate_buttons_order_idx" ON "_pages_v_blocks_sigi_estimate_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_estimate_buttons_parent_id_idx" ON "_pages_v_blocks_sigi_estimate_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_estimate_buttons_locales_locale_parent_" ON "_pages_v_blocks_sigi_estimate_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_estimate_order_idx" ON "_pages_v_blocks_sigi_estimate" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_estimate_parent_id_idx" ON "_pages_v_blocks_sigi_estimate" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_estimate_path_idx" ON "_pages_v_blocks_sigi_estimate" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_estimate_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_sigi_estimate_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_compare_columns_order_idx" ON "_pages_v_blocks_sigi_compare_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_compare_columns_parent_id_idx" ON "_pages_v_blocks_sigi_compare_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_compare_columns_locales_locale_parent_i" ON "_pages_v_blocks_sigi_compare_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_compare_groups_rows_order_idx" ON "_pages_v_blocks_sigi_compare_groups_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_compare_groups_rows_parent_id_idx" ON "_pages_v_blocks_sigi_compare_groups_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_compare_groups_rows_locales_locale_pare" ON "_pages_v_blocks_sigi_compare_groups_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_compare_groups_order_idx" ON "_pages_v_blocks_sigi_compare_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_compare_groups_parent_id_idx" ON "_pages_v_blocks_sigi_compare_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_compare_groups_locales_locale_parent_id" ON "_pages_v_blocks_sigi_compare_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_compare_order_idx" ON "_pages_v_blocks_sigi_compare" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_compare_parent_id_idx" ON "_pages_v_blocks_sigi_compare" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_compare_path_idx" ON "_pages_v_blocks_sigi_compare" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_compare_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_compare_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cta_buttons_order_idx" ON "_pages_v_blocks_sigi_cta_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cta_buttons_parent_id_idx" ON "_pages_v_blocks_sigi_cta_buttons" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cta_buttons_locales_locale_parent_id_un" ON "_pages_v_blocks_sigi_cta_buttons_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cta_order_idx" ON "_pages_v_blocks_sigi_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sigi_cta_parent_id_idx" ON "_pages_v_blocks_sigi_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sigi_cta_path_idx" ON "_pages_v_blocks_sigi_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_sigi_cta_locales_locale_parent_id_unique" ON "_pages_v_blocks_sigi_cta_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_sigi_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_pills_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_hero_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_story_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_story_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_story_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_story_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_story_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_rows_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_rows_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_flow_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones_items_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones_items_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_phones_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases_items_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases_items_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases_items_card_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases_items_card_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cases_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans_plans_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_estimate_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_estimate_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_estimate_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_estimate_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_estimate_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare_groups_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare_groups_rows_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_compare_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cta_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cta_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_sigi_cta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_pills" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_pills_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_hero_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cards_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cards_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_story_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_story_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_story_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_story_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_story" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_story_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_steps_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_rows_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_rows_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_flow_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_phones_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_card_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_card_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cases_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans_features_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_plans" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_plans_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_estimate" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_estimate_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups_rows_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare_groups_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_compare_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cta_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cta_buttons_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_sigi_cta_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_sigi_hero_buttons" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_pills" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_pills_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_images" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_images_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_cards" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero" CASCADE;
  DROP TABLE "pages_blocks_sigi_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cards_items" CASCADE;
  DROP TABLE "pages_blocks_sigi_cards_items_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cards" CASCADE;
  DROP TABLE "pages_blocks_sigi_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_story_steps" CASCADE;
  DROP TABLE "pages_blocks_sigi_story_steps_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_story_buttons" CASCADE;
  DROP TABLE "pages_blocks_sigi_story_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_story" CASCADE;
  DROP TABLE "pages_blocks_sigi_story_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_steps" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_steps_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_rows_items" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_rows_items_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_rows" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_buttons" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow" CASCADE;
  DROP TABLE "pages_blocks_sigi_flow_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones_items_list" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones_items_list_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones_items" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones_items_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones_buttons" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones" CASCADE;
  DROP TABLE "pages_blocks_sigi_phones_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases_items_features" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases_items_features_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases_items_card_items" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases_items_card_items_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases_items" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases_items_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases" CASCADE;
  DROP TABLE "pages_blocks_sigi_cases_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans_plans_features" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans_plans_features_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans_plans" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans_plans_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans_buttons" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans" CASCADE;
  DROP TABLE "pages_blocks_sigi_plans_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_estimate_plans" CASCADE;
  DROP TABLE "pages_blocks_sigi_estimate_plans_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_estimate_buttons" CASCADE;
  DROP TABLE "pages_blocks_sigi_estimate_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_estimate" CASCADE;
  DROP TABLE "pages_blocks_sigi_estimate_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare_columns" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare_columns_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare_groups_rows" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare_groups_rows_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare_groups" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare_groups_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare" CASCADE;
  DROP TABLE "pages_blocks_sigi_compare_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cta_buttons" CASCADE;
  DROP TABLE "pages_blocks_sigi_cta_buttons_locales" CASCADE;
  DROP TABLE "pages_blocks_sigi_cta" CASCADE;
  DROP TABLE "pages_blocks_sigi_cta_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_pills" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_pills_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_images" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_images_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cards_items" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cards_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_story_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_story_steps_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_story_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_story_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_story" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_story_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_steps_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_rows_items" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_rows_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_flow_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones_items_list" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones_items_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones_items" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_phones_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases_items_features" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases_items_features_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases_items_card_items" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases_items_card_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases_items" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cases_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans_plans_features" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans_plans_features_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans_plans_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_plans_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_estimate_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_estimate_plans_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_estimate_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_estimate_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_estimate" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_estimate_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare_columns_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare_groups_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare_groups_rows_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare_groups_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_compare_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cta_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cta_buttons_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_sigi_cta_locales" CASCADE;
  ALTER TABLE "site_settings" ALTER COLUMN "email_notifications_from_name" SET DEFAULT 'HRIS Website';
  ALTER TABLE "_site_settings_v" ALTER COLUMN "version_email_notifications_from_name" SET DEFAULT 'HRIS Website';
  DROP TYPE "public"."enum_pages_blocks_sigi_hero_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_sigi_hero_cards_tone";
  DROP TYPE "public"."enum_pages_blocks_sigi_hero_variant";
  DROP TYPE "public"."enum_pages_blocks_sigi_hero_tone";
  DROP TYPE "public"."enum_pages_blocks_sigi_cards_items_tone";
  DROP TYPE "public"."enum_pages_blocks_sigi_cards_variant";
  DROP TYPE "public"."enum_pages_blocks_sigi_cards_tone";
  DROP TYPE "public"."enum_pages_blocks_sigi_story_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_sigi_flow_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_sigi_phones_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_sigi_cases_items_visual";
  DROP TYPE "public"."enum_pages_blocks_sigi_cases_tone";
  DROP TYPE "public"."enum_pages_blocks_sigi_plans_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_sigi_estimate_buttons_style";
  DROP TYPE "public"."enum_pages_blocks_sigi_cta_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_hero_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_hero_cards_tone";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_hero_variant";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_hero_tone";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_cards_items_tone";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_cards_variant";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_cards_tone";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_story_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_flow_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_phones_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_cases_items_visual";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_cases_tone";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_plans_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_estimate_buttons_style";
  DROP TYPE "public"."enum__pages_v_blocks_sigi_cta_buttons_style";`)
}
