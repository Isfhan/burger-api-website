---
sidebar_label: Forms and File Uploads
---

# Forms and File Uploads

Add a `form` schema to a method in `schema.ts` to accept an HTML form or a file upload. The validated form is on `ctx.validated.form`.

```ts title="api/avatars/schema.ts"
import { z } from "zod";

export const POST = {
  form: z.object({
    name: z.string(),
    avatar: z.file().max(2_000_000).mime(["image/png", "image/jpeg"]),
  }),
};
```

```ts title="api/avatars/route.ts"
import { defineRoute } from "burger-api";
import { POST as PostSchema } from "./schema";

export const POST = defineRoute(PostSchema, async (ctx) => {
  const { name, avatar } = ctx.validated.form; // avatar is a File
  await Bun.write(`uploads/${avatar.name}`, avatar);
  return Response.json({ name, size: avatar.size }, { status: 201 });
});
```

Send it like any form:

```bash
curl -F name=Ada -F avatar=@me.png http://localhost:4000/api/avatars
```

## Rules

- The body must be `multipart/form-data` or `application/x-www-form-urlencoded`. Other content types, JSON included, get `415`.
- Files arrive as `File` objects. Check size and type in the schema, as above.
- A field sent more than once becomes an array. Use `z.array(...)` for it.
- Form values are text. Turn on [coercion](/docs/validation/coercion) or use `z.coerce.number()` for numbers and booleans.
- A form that fails the schema gets `422`.
- A method has a `body` or a `form` schema, not both. Using both is a startup error.
- Only routes with a `form` schema accept forms. Routes with a `body` schema stay JSON-only.
- `ctx.formData()` still works in the handler if you need the raw form.
- The [OpenAPI docs](/docs/api/openapi) list the route as a form upload, with file fields marked as files.

## Without a schema

A route without a `form` schema can still read a form with `ctx.formData()`:

```ts title="api/upload/route.ts"
import type { BurgerContext } from "burger-api";

export async function POST(ctx: BurgerContext) {
  const form = await ctx.formData();
  const file = form.get("file") as File;
  return Response.json({ name: file.name, size: file.size });
}
```

## Limits

Bun rejects bodies larger than 128 MB with `413`. Change the limit with the [`maxRequestBodySize`](/docs/core/server-options) option. To set a limit per route, use the [body-size-limiter](/docs/ecosystem/body-size-limiter) hook.

## Related

- [Body Validation](/docs/validation/body)
- [Coercion](/docs/validation/coercion)
- [Schema Definition](/docs/validation/schema)
