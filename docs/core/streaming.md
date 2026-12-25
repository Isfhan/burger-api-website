---
sidebar_label: Streaming (SSE)
---

# Streaming with Server-Sent Events

Use `sse()` to send a response piece by piece, such as an AI reply or live updates. The browser reads it with `EventSource` or `fetch`.

## Stream a reply

Pass a generator. Each `yield` is sent right away:

```ts title="src/api/chat/route.ts"
import type { BurgerContext } from "burger-api";
import { sse } from "burger-api/sse";

export function GET(ctx: BurgerContext) {
  return sse(ctx, async function* () {
    for (const word of ["Hello", "from", "BurgerAPI"]) {
      yield word;
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  });
}
```

Text is sent as it is. Objects are sent as JSON.

Most AI libraries return something you can pass straight in. Hand over `signal`, so the model stops when the visitor leaves:

```ts
return sse(ctx, ({ signal }) => model.stream(prompt, { signal }));
```

## Name an event

Wrap an item with `event()` to set its name or id:

```ts
import { event, sse } from "burger-api/sse";

yield event({ event: "done", id: "42", data: { ok: true } });
```

After a lost connection, the browser sends the last id back. Read it from `lastEventId`, next to `signal`.

## Quiet streams

Bun closes a connection that sends nothing for about 10 seconds. `sse()` prevents that by sending a small comment, called a heartbeat, every 8 seconds. Browsers ignore it.

Change it with `heartbeat`, in seconds, if something in front of your app closes quiet connections sooner:

```ts
return sse(ctx, source, { heartbeat: 4 });
```

## Good to know

- When the visitor leaves, your generator stops and its `finally` block runs.
- If your code throws, the error is logged and the visitor only sees a general error event.
- The [timeout hook](/docs/ecosystem/timeout) limits the time until the stream starts, not its length.

## Related

- [Response Types](/docs/core/response-types)
- [WebSocket](/docs/websocket/overview)
