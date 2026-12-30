"""Concurrent JSON lines over inherited pipes. No web server is started."""
import asyncio
import json
import sys
from pathlib import Path

import httpx
from fastapi import FastAPI

# Python runs in isolated mode. Load only the sibling router from the plugin.
sys.path.insert(0, str(Path(__file__).resolve().parent))
import plugin_api as api

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
app.include_router(api.router)


async def dispatch(client, message):
    try:
        result = await client.request(
            message["method"], message["path"], content=message["body"].encode(),
            headers={"Content-Type": "application/json"},
        )
        status = result.status_code
        # Validation traces may contain typed text or addresses.
        body = result.json() if status == 200 else {"fault": "invalid"}
    except Exception:
        status, body = 500, {"fault": "api"}
    print(json.dumps([message["id"], status, body], separators=(",", ":")), flush=True)


async def main():
    pending = set()
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://worker.invalid", trust_env=False
    ) as client:
        while line := await asyncio.to_thread(sys.stdin.buffer.readline):
            task = asyncio.create_task(dispatch(client, json.loads(line)))
            pending.add(task)
            task.add_done_callback(pending.discard)
        if pending:
            await asyncio.gather(*pending, return_exceptions=True)
        cast = api._live
        if cast:
            cast.stop()
            await asyncio.wait_for(cast.closed.wait(), 15)


if __name__ == "__main__":
    asyncio.run(main())