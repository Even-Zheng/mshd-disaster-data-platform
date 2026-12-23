#!/usr/bin/env python3
"""Bridge an external real-time JSON feed into the MSHD ingestion API.

Configure with environment variables:
  MSHD_SOURCE_URL   required, an endpoint returning an array or {items: []}
  MSHD_TARGET_URL   optional, defaults to http://127.0.0.1:8765/api/ingest
  MSHD_SOURCE_TOKEN  optional Bearer token for the source endpoint
  MSHD_INTERVAL      optional polling interval in seconds, defaults to 15

The source payload is passed through unchanged. Each item must include the
required MSHD fields (regionCode, timestamp, sourceCode, carrierCode,
disasterCode) or an already generated 36-digit id.
"""
from __future__ import annotations

import json
import os
import time
from urllib.request import Request, urlopen

SOURCE_URL = os.environ.get("MSHD_SOURCE_URL", "").strip()
TARGET_URL = os.environ.get("MSHD_TARGET_URL", "http://127.0.0.1:8765/api/ingest")
TOKEN = os.environ.get("MSHD_SOURCE_TOKEN", "").strip()
INTERVAL = max(3, int(os.environ.get("MSHD_INTERVAL", "15")))

def get_source():
    headers = {"Accept": "application/json"}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    request = Request(SOURCE_URL, headers=headers)
    with urlopen(request, timeout=20) as response:
        payload = json.loads(response.read().decode("utf-8"))
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict) and isinstance(payload.get("items"), list):
        return payload["items"]
    raise ValueError("源接口必须返回数组或 {items: []}")

def push(items):
    body = json.dumps({"items": items}, ensure_ascii=False).encode("utf-8")
    request = Request(TARGET_URL, data=body, method="POST", headers={"Content-Type": "application/json"})
    with urlopen(request, timeout=20) as response:
        return json.loads(response.read().decode("utf-8"))

def main():
    if not SOURCE_URL:
        raise SystemExit("请先设置 MSHD_SOURCE_URL")
    print(f"实时连接器已启动：每 {INTERVAL} 秒读取 {SOURCE_URL}")
    while True:
        try:
            items = get_source()
            if items:
                result = push(items)
                print(f"已推送 {result.get('accepted', len(items))} 条灾情数据")
            else:
                print("源接口暂无新数据")
        except Exception as exc:
            print(f"连接器异常：{exc}")
        time.sleep(INTERVAL)

if __name__ == "__main__":
    main()
