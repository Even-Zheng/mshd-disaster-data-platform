#!/usr/bin/env python3
"""MSHD 2.0 disaster data management service.

The service deliberately uses the Python standard library so it can be started
on an offline emergency workstation without installing a framework.
"""
from __future__ import annotations

import csv
import io
import json
import mimetypes
import os
import re
import threading
import uuid
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
RECORDS_FILE = DATA_DIR / "records.json"
DICTIONARY_FILE = DATA_DIR / "dictionaries.json"
REGIONS_FILE = DATA_DIR / "regions.sample.json"
PORT = int(os.environ.get("MSHD_PORT", "8765"))
LOCK = threading.RLock()

DEFAULT_DICTIONARIES = {
    "sources": [
        {"code": "100", "category": "业务报送数据", "name": "前方地震应急指挥部"},
        {"code": "101", "category": "业务报送数据", "name": "后方地震应急指挥部"},
        {"code": "120", "category": "业务报送数据", "name": "应急指挥技术系统"},
        {"code": "121", "category": "业务报送数据", "name": "社会服务工程应急救援系统"},
        {"code": "200", "category": "泛在感知数据", "name": "互联网感知"},
        {"code": "201", "category": "泛在感知数据", "name": "通信网感知"},
        {"code": "202", "category": "泛在感知数据", "name": "舆情网感知"},
        {"code": "203", "category": "泛在感知数据", "name": "电力系统感知"},
        {"code": "205", "category": "泛在感知数据", "name": "其他感知"},
        {"code": "206", "category": "泛在感知数据", "name": "国家应急广播"},
        {"code": "300", "category": "其他数据", "name": "承载体基础数据"},
    ],
    "carriers": [
        {"code": "0", "name": "文字", "icon": "text"},
        {"code": "1", "name": "图像", "icon": "image"},
        {"code": "2", "name": "音频", "icon": "audio"},
        {"code": "3", "name": "视频", "icon": "video"},
        {"code": "4", "name": "其他", "icon": "other"},
    ],
    "disasters": [
        {"code": "101001", "category": "震情", "subcategory": "震情信息", "indicator": "地理位置", "indicatorCode": "001", "unit": ""},
        {"code": "101002", "category": "震情", "subcategory": "震情信息", "indicator": "时间", "indicatorCode": "002", "unit": ""},
        {"code": "101003", "category": "震情", "subcategory": "震情信息", "indicator": "震级", "indicatorCode": "003", "unit": "级"},
        {"code": "101004", "category": "震情", "subcategory": "震情信息", "indicator": "震源深度", "indicatorCode": "004", "unit": "km"},
        {"code": "201001", "category": "人员伤亡及失踪", "subcategory": "死亡", "indicator": "受灾人数", "indicatorCode": "001", "unit": "人"},
        {"code": "202001", "category": "人员伤亡及失踪", "subcategory": "受伤", "indicator": "受灾人数", "indicatorCode": "001", "unit": "人"},
        {"code": "301001", "category": "房屋破坏", "subcategory": "土木", "indicator": "一般损坏面积", "indicatorCode": "001", "unit": "㎡"},
        {"code": "302001", "category": "房屋破坏", "subcategory": "砖木", "indicator": "一般损坏面积", "indicatorCode": "001", "unit": "㎡"},
        {"code": "303002", "category": "房屋破坏", "subcategory": "砖混", "indicator": "严重损坏面积", "indicatorCode": "002", "unit": "㎡"},
        {"code": "401001", "category": "生命线工程灾情", "subcategory": "交通", "indicator": "受灾设施数", "indicatorCode": "001", "unit": "处"},
        {"code": "402003", "category": "生命线工程灾情", "subcategory": "供水", "indicator": "受灾程度", "indicatorCode": "003", "unit": "级"},
        {"code": "504002", "category": "次生灾害", "subcategory": "岩溶塌陷", "indicator": "灾害范围", "indicatorCode": "002", "unit": "km²"},
        {"code": "502003", "category": "次生灾害", "subcategory": "滑坡", "indicator": "受灾程度", "indicatorCode": "003", "unit": "级"},
        {"code": "601001", "category": "灾害预警", "subcategory": "国家应急广播", "indicator": "预警等级", "indicatorCode": "001", "unit": "级"},
    ],
}

def now_iso() -> str:
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")

def parse_iso(value):
    try:
        return datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return None

def read_json(path: Path, fallback):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError):
        return fallback

def write_json(path: Path, value) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding="utf-8")
    temp.replace(path)

def dictionaries():
    return read_json(DICTIONARY_FILE, DEFAULT_DICTIONARIES)

def records():
    return read_json(RECORDS_FILE, [])

def regions():
    return read_json(REGIONS_FILE, [])

def find_code(items, code):
    return next((x for x in items if x.get("code") == code), None)

def normalize_code(value, width):
    value = str(value or "").strip()
    if not value.isdigit() or len(value) != width:
        raise ValueError(f"编码必须是 {width} 位数字")
    return value

def decode_code(code: str):
    code = str(code or "").strip()
    if not re.fullmatch(r"\d{36}", code):
        raise ValueError("一体化编码必须是 36 位数字：震情 26 位 + 来源 3 位 + 载体 1 位 + 灾情 6 位")
    ds = dictionaries()
    event = code[:26]
    result = {
        "code": code,
        "segments": {
            "event": event,
            "regionCode": event[:12],
            "timestamp": event[12:],
            "sourceCode": code[26:29],
            "carrierCode": code[29:30],
            "disasterCode": code[30:],
        },
    }
    source = find_code(ds["sources"], code[26:29])
    carrier = find_code(ds["carriers"], code[29:30])
    disaster = find_code(ds["disasters"], code[30:])
    result["source"] = source or {"code": code[26:29], "category": "未登记来源", "name": "待补充"}
    result["carrier"] = carrier or {"code": code[29:30], "name": "未登记载体"}
    result["disaster"] = disaster or {"code": code[30:], "category": "未登记灾情", "subcategory": "待补充", "indicator": "待补充", "indicatorCode": code[33:], "unit": ""}
    try:
        ts = datetime.strptime(event[12:], "%Y%m%d%H%M%S")
        result["eventTime"] = ts.isoformat(sep=" ")
    except ValueError:
        result["eventTime"] = event[12:]
    return result

def encode_code(payload):
    region = normalize_code(payload.get("regionCode"), 12)
    timestamp = str(payload.get("timestamp") or payload.get("reportedAt") or "").replace("-", "").replace("T", "").replace(":", "").replace(" ", "")[:14]
    timestamp = normalize_code(timestamp, 14)
    source = normalize_code(payload.get("sourceCode"), 3)
    carrier = normalize_code(payload.get("carrierCode"), 1)
    disaster = normalize_code(payload.get("disasterCode"), 6)
    return region + timestamp + source + carrier + disaster

def enrich_record(raw):
    ds = dictionaries()
    code = raw.get("id") or encode_code(raw)
    decoded = decode_code(code)
    src = decoded["source"]
    car = decoded["carrier"]
    dis = decoded["disaster"]
    rid = raw.get("recordId") or f"R-{uuid.uuid4().hex[:8].upper()}"
    region = next((r for r in regions() if str(r.get("id")) == decoded["segments"]["regionCode"]), {})
    return {
        "recordId": rid, "id": code,
        "eventName": raw.get("eventName") or "未命名地震事件",
        "title": raw.get("title") or dis.get("indicator", "灾情信息"),
        "content": raw.get("content") or "",
        "sourceCode": decoded["segments"]["sourceCode"], "sourceCategory": src.get("category", ""), "sourceName": src.get("name", ""),
        "carrierCode": decoded["segments"]["carrierCode"], "carrierName": car.get("name", ""),
        "disasterCode": decoded["segments"]["disasterCode"], "disasterCategory": dis.get("category", ""), "disasterSubcategory": dis.get("subcategory", ""), "indicatorName": dis.get("indicator", ""),
        "regionCode": decoded["segments"]["regionCode"], "province": raw.get("province") or region.get("province", ""), "city": raw.get("city") or region.get("city", ""), "county": raw.get("county") or region.get("county", ""), "town": raw.get("town") or region.get("town", ""), "village": raw.get("village") or region.get("village", ""),
        "value": raw.get("value", 0), "unit": raw.get("unit") or dis.get("unit", ""),
        "severity": raw.get("severity") or "一般", "status": raw.get("status") or "已归档",
        "reportedAt": raw.get("reportedAt") or decoded.get("eventTime", now_iso()),
        "updatedAt": now_iso(), "media": raw.get("media") or [],
        "lat": raw.get("lat"), "lng": raw.get("lng"),
    }

def summary(data):
    source = {}
    disaster = {}
    trend = {}
    severity = {"紧急": 0, "严重": 0, "一般": 0, "提示": 0}
    for r in data:
        source[r.get("sourceCategory", "其他")] = source.get(r.get("sourceCategory", "其他"), 0) + 1
        disaster[r.get("disasterCategory", "其他")] = disaster.get(r.get("disasterCategory", "其他"), 0) + 1
        month = str(r.get("reportedAt", ""))[:7] or "未知"
        trend[month] = trend.get(month, 0) + 1
        sev = r.get("severity", "一般")
        severity[sev] = severity.get(sev, 0) + 1
    ordered_trend = [{"month": k, "count": trend[k]} for k in sorted(trend)]
    return {
        "total": len(data), "active": sum(1 for r in data if r.get("status") not in ("已归档", "已关闭")),
        "today": sum(1 for r in data if str(r.get("updatedAt", ""))[:10] == now_iso()[:10]),
        "coverage": len({r.get("regionCode") for r in data if r.get("regionCode")}),
        "sourceDistribution": [{"name": k, "value": v} for k, v in sorted(source.items(), key=lambda x: -x[1])],
        "disasterDistribution": [{"name": k, "value": v} for k, v in sorted(disaster.items(), key=lambda x: -x[1])],
        "trend": ordered_trend[-12:], "severity": severity,
        "latest": sorted(data, key=lambda x: x.get("updatedAt", ""), reverse=True)[:8],
    }

def spatial_query(data, query):
    """Filter and aggregate records for map and GIS clients."""
    severity = query.get("severity", [""])[0]
    disaster = query.get("disaster", [""])[0]
    source = query.get("source", [""])[0]
    province = query.get("province", [""])[0]
    level = query.get("level", ["province"])[0]
    if level not in ("province", "city", "county"):
        level = "province"
    start = parse_iso(query.get("start", [""])[0] + "T00:00:00") if query.get("start", [""])[0] else None
    end = parse_iso(query.get("end", [""])[0] + "T23:59:59.999999") if query.get("end", [""])[0] else None
    if start:
        start = start.replace(tzinfo=None)
    if end:
        end = end.replace(tzinfo=None)

    def record_time(item):
        value = parse_iso(item.get("reportedAt")) or parse_iso(item.get("updatedAt"))
        return value.replace(tzinfo=None) if value else None

    filtered = []
    for item in data:
        if severity and item.get("severity") != severity:
            continue
        if disaster and item.get("disasterCategory") != disaster:
            continue
        if source and item.get("sourceCategory") != source:
            continue
        if province and item.get("province") != province:
            continue
        timestamp = record_time(item)
        if start and (not timestamp or timestamp < start):
            continue
        if end and (not timestamp or timestamp > end):
            continue
        filtered.append(item)

    field = {"province": "province", "city": "city", "county": "county"}[level]
    rank = {"紧急": 4, "严重": 3, "一般": 2, "提示": 1}
    grouped = {}
    for item in filtered:
        name = item.get(field) or (item.get("city") if level == "county" else "未标注") or "未标注"
        bucket = grouped.setdefault(name, {"name": name, "count": 0, "highSeverity": 0, "maxSeverity": 0})
        bucket["count"] += 1
        value = rank.get(item.get("severity"), 0)
        bucket["maxSeverity"] = max(bucket["maxSeverity"], value)
        if value >= 3:
            bucket["highSeverity"] += 1
    by_disaster = {}
    by_source = {}
    for item in filtered:
        by_disaster[item.get("disasterCategory") or "其他"] = by_disaster.get(item.get("disasterCategory") or "其他", 0) + 1
        by_source[item.get("sourceCategory") or "其他"] = by_source.get(item.get("sourceCategory") or "其他", 0) + 1
    regions = sorted(grouped.values(), key=lambda x: (-x["count"], x["name"]))
    return {
        "level": level,
        "province": province,
        "total": len(filtered),
        "highSeverity": sum(1 for item in filtered if rank.get(item.get("severity"), 0) >= 3),
        "affectedRegions": len(regions),
        "regions": regions,
        "disasters": [{"name": k, "value": v} for k, v in sorted(by_disaster.items(), key=lambda x: -x[1])],
        "sources": [{"name": k, "value": v} for k, v in sorted(by_source.items(), key=lambda x: -x[1])],
        "items": filtered,
    }

def json_bytes(value):
    return json.dumps(value, ensure_ascii=False).encode("utf-8")

class Handler(BaseHTTPRequestHandler):
    server_version = "MSHD/2.0"
    def log_message(self, fmt, *args):
        return
    def send_json(self, value, status=HTTPStatus.OK):
        body = json_bytes(value)
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)
    def send_text(self, value, content_type="text/plain; charset=utf-8", status=HTTPStatus.OK):
        body = value.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)
    def do_OPTIONS(self):
        self.send_response(HTTPStatus.NO_CONTENT)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.end_headers()
    def read_body(self):
        length = int(self.headers.get("Content-Length", 0))
        return self.rfile.read(length).decode("utf-8") if length else ""
    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        query = parse_qs(parsed.query)
        try:
            if path == "/api/health":
                return self.send_json({"status": "ok", "service": "MSHD 2.0", "time": now_iso()})
            if path == "/api/dictionaries":
                return self.send_json(dictionaries())
            if path == "/api/summary":
                with LOCK: data = records()
                return self.send_json(summary(data))
            if path == "/api/spatial":
                with LOCK: data = records()
                return self.send_json(spatial_query(data, query))
            if path == "/api/records":
                with LOCK: data = records()
                since = query.get("since", [""])[0]
                if since:
                    cutoff = parse_iso(since)
                    if cutoff:
                        data = [r for r in data if (parse_iso(r.get("updatedAt")) or datetime.min.replace(tzinfo=timezone.utc)) > cutoff]
                term = query.get("q", [""])[0].lower()
                status = query.get("status", [""])[0]
                source = query.get("source", [""])[0]
                if term: data = [r for r in data if term in json.dumps(r, ensure_ascii=False).lower()]
                if status: data = [r for r in data if r.get("status") == status]
                if source: data = [r for r in data if r.get("sourceCategory") == source]
                data = sorted(data, key=lambda x: x.get("updatedAt", ""), reverse=True)
                return self.send_json({"items": data, "total": len(data), "lastUpdatedAt": max((r.get("updatedAt", "") for r in data), default="")})
            if path.startswith("/api/records/"):
                rid = unquote(path.rsplit("/", 1)[-1])
                with LOCK: item = next((r for r in records() if r.get("recordId") == rid or r.get("id") == rid), None)
                if not item: return self.send_json({"error": "记录不存在"}, HTTPStatus.NOT_FOUND)
                return self.send_json(item)
            if path == "/api/decode":
                return self.send_json(decode_code(query.get("code", [""])[0]))
            if path == "/api/regions":
                term = query.get("q", [""])[0].lower()
                limit = min(int(query.get("limit", ["50"])[0]), 200)
                data = regions()
                if term: data = [r for r in data if term in json.dumps(r, ensure_ascii=False).lower()]
                return self.send_json({"items": data[:limit], "total": len(data)})
            if path == "/api/export":
                with LOCK: data = records()
                output = io.StringIO(); fields = ["recordId", "id", "eventName", "sourceName", "carrierName", "disasterCategory", "disasterSubcategory", "indicatorName", "province", "city", "county", "value", "unit", "severity", "status", "reportedAt"]
                writer = csv.DictWriter(output, fieldnames=fields, extrasaction="ignore"); writer.writeheader(); writer.writerows(data)
                body = output.getvalue().encode("utf-8-sig")
                self.send_response(HTTPStatus.OK); self.send_header("Content-Type", "text/csv; charset=utf-8"); self.send_header("Content-Disposition", "attachment; filename=mshd_records.csv"); self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body); return
            return self.serve_static(path)
        except ValueError as exc:
            return self.send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)
        except Exception as exc:
            return self.send_json({"error": str(exc)}, HTTPStatus.INTERNAL_SERVER_ERROR)
    def do_POST(self):
        path = urlparse(self.path).path
        try:
            raw = self.read_body()
            payload = json.loads(raw or "{}")
            if path == "/api/records":
                item = enrich_record(payload)
                with LOCK:
                    data = records(); data = [r for r in data if r.get("recordId") != item["recordId"]]; data.append(item); write_json(RECORDS_FILE, data)
                return self.send_json(item, HTTPStatus.CREATED)
            if path == "/api/ingest":
                batch = payload if isinstance(payload, list) else payload.get("items", [])
                if not isinstance(batch, list) or not batch: raise ValueError("items 必须是非空数组")
                items = [enrich_record(x) for x in batch]
                with LOCK:
                    data = records(); existing = {r.get("recordId"): r for r in data}; existing.update({r["recordId"]: r for r in items}); write_json(RECORDS_FILE, list(existing.values()))
                return self.send_json({"accepted": len(items), "items": items}, HTTPStatus.CREATED)
            return self.send_json({"error": "接口不存在"}, HTTPStatus.NOT_FOUND)
        except (ValueError, json.JSONDecodeError) as exc:
            return self.send_json({"error": str(exc)}, HTTPStatus.BAD_REQUEST)
    def serve_static(self, path):
        rel = path.lstrip("/") or "index.html"
        target = (ROOT / rel).resolve()
        if ROOT not in target.parents and target != ROOT or not target.is_file():
            target = ROOT / "index.html"
        body = target.read_bytes()
        content_type = mimetypes.guess_type(str(target))[0] or "application/octet-stream"
        if target.suffix == ".js": content_type = "text/javascript; charset=utf-8"
        if target.suffix == ".css": content_type = "text/css; charset=utf-8"
        self.send_response(HTTPStatus.OK); self.send_header("Content-Type", content_type); self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)

def ensure_data():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not DICTIONARY_FILE.exists(): write_json(DICTIONARY_FILE, DEFAULT_DICTIONARIES)
    if not RECORDS_FILE.exists(): write_json(RECORDS_FILE, [])

if __name__ == "__main__":
    ensure_data()
    print(f"MSHD 2.0 running at http://127.0.0.1:{PORT}")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
