#!/usr/bin/env python3
"""接入国家应急广播预警并转换为 MSHD 记录。

国家应急广播的公开接口是 POST JSON，返回值位于 datas 数组中，
字段包含标题、正文、发布时间和预警颜色。本脚本将它转换为系统的
36 位一体化编码格式，再提交到本地 /api/ingest。

环境变量：
  MSHD_CNEB_URL       可选，默认 https://gdapi.cnr.cn/yjwnews
  MSHD_TARGET_URL     可选，默认 http://127.0.0.1:8765/api/ingest
  MSHD_INTERVAL       可选，默认 60 秒
  MSHD_CNEB_SIZE      可选，每次拉取数量，默认 100
  MSHD_CNEB_PROVINCE  可选，只拉取一个省份，例如 四川省
  MSHD_ONCE            可选，设为 1 时只拉取一次后退出
"""
from __future__ import annotations

import html
import json
import os
import re
import time
from datetime import datetime
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_URL = "https://gdapi.cnr.cn/yjwnews"
SOURCE_URL = os.environ.get("MSHD_CNEB_URL", DEFAULT_URL).strip()
TARGET_URL = os.environ.get("MSHD_TARGET_URL", "http://127.0.0.1:8765/api/ingest").strip()
INTERVAL = max(15, int(os.environ.get("MSHD_INTERVAL", "60")))
SIZE = max(1, min(200, int(os.environ.get("MSHD_CNEB_SIZE", "100"))))
PROVINCE_FILTER = os.environ.get("MSHD_CNEB_PROVINCE", "").strip()
ONCE = os.environ.get("MSHD_ONCE", "").strip() == "1"

SOURCE_CODE = "206"       # 泛在感知数据 / 国家应急广播
CARRIER_CODE = "0"        # 文字
DISASTER_CODE = "601001"  # 灾害预警 / 预警等级
DEFAULT_REGION = "000000000000"

PROVINCES = [
    "内蒙古自治区", "广西壮族自治区", "西藏自治区", "宁夏回族自治区", "新疆维吾尔自治区",
    "香港特别行政区", "澳门特别行政区", "黑龙江省", "吉林省", "辽宁省", "河北省", "山西省",
    "江苏省", "浙江省", "安徽省", "福建省", "江西省", "山东省", "河南省", "湖北省", "湖南省",
    "广东省", "海南省", "四川省", "贵州省", "云南省", "陕西省", "甘肃省", "青海省", "台湾省",
    "北京市", "天津市", "上海市", "重庆市",
]

SEVERITY_RANK = {"红色": ("紧急", 4), "橙色": ("严重", 3), "黄色": ("一般", 2), "蓝色": ("提示", 1)}
WARNING_WORDS = (
    "暴雨", "雷电", "台风", "高温", "寒潮", "大风", "暴雪", "冰冻", "道路结冰", "大雾",
    "沙尘", "干旱", "霜冻", "洪水", "山洪", "地质灾害", "泥石流", "滑坡", "森林火险",
    "海浪", "风暴潮", "海啸", "地震", "寒冷", "冰雹", "强对流", "雷雨大风", "霾",
)


def read_province_codes():
    """读取项目生成的省级代表行政区编码；没有文件时退回零编码。"""
    path = ROOT / "data" / "province_region_codes.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return {str(k): str(v).zfill(12) for k, v in data.items()}
    except (FileNotFoundError, json.JSONDecodeError, TypeError):
        return {}


PROVINCE_CODES = read_province_codes()


def clean_text(value):
    value = html.unescape(str(value or ""))
    value = re.sub(r"<[^>]+>", "", value)
    return re.sub(r"\s+", " ", value).strip()


def province_tokens():
    tokens = {}
    for name in PROVINCES:
        tokens[name] = name
        for suffix in ("特别行政区", "维吾尔自治区", "壮族自治区", "回族自治区", "自治区", "省", "市"):
            if name.endswith(suffix):
                short = name[: -len(suffix)]
                if len(short) >= 2:
                    tokens[short] = name
                break
    return sorted(tokens.items(), key=lambda item: len(item[0]), reverse=True)


PROVINCE_TOKENS = province_tokens()


def find_province(text):
    text = str(text or "")
    for token, name in PROVINCE_TOKENS:
        if token in text:
            return name
    return ""


def split_location(title, province):
    """从“省市县发布……”标题提取可读的市/县文本。"""
    if not province:
        return "", ""
    token = next((token for token, name in PROVINCE_TOKENS if name == province and token in title), province)
    if token not in title:
        return "", ""
    tail = title.split(token, 1)[1]
    tail = re.split(r"(?:发布|气象台|发生|出现|预计|继续)", tail, maxsplit=1)[0]
    tail = tail.strip(" ：:，,、")
    for suffix in ("自治州", "地区", "盟", "市"):
        pos = tail.find(suffix)
        if pos >= 0:
            city = tail[: pos + len(suffix)]
            county = tail[pos + len(suffix):].strip()
            return city, county
    return tail, ""


def parse_time(value):
    value = str(value or "").strip()
    for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M", "%Y/%m/%d %H:%M:%S"):
        try:
            return datetime.strptime(value, fmt).strftime("%Y%m%d%H%M%S")
        except ValueError:
            pass
    return datetime.now().strftime("%Y%m%d%H%M%S")


def severity_of(record):
    text = " ".join(str(record.get(k, "")) for k in ("iconDesc", "doctitle", "docabstract"))
    for color, result in SEVERITY_RANK.items():
        if color in text:
            return result
    if "解除" in text:
        return "提示", 0
    return "一般", 2


def warning_name(record):
    text = clean_text(record.get("iconDesc") or record.get("doctitle"))
    for word in WARNING_WORDS:
        if word in text:
            return word
    return text.split("|")[0].strip() or "综合灾害预警"


def fetch():
    payload = {
        "from": "home",
        "keyword": "",
        "province": PROVINCE_FILTER,
        "city": "",
        "level": "",
        "starttime": "",
        "endtime": "",
        "page": "1",
        "size": str(SIZE),
    }
    request = Request(
        SOURCE_URL,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        method="POST",
        headers={"Accept": "application/json", "Content-Type": "application/json", "User-Agent": "MSHD-Disaster-Platform/1.0"},
    )
    with urlopen(request, timeout=30) as response:
        body = json.loads(response.read().decode("utf-8"))
    if body.get("status") not in (200, "200"):
        raise RuntimeError(f"国家应急广播返回异常：{body.get('message', body.get('status'))}")
    return body.get("datas") or []


def normalize(record):
    title = clean_text(record.get("doctitle") or "国家应急广播预警")
    content = clean_text(record.get("docabstract") or record.get("doccontent") or title)
    province = find_province(" ".join((title, content)))
    city, county = split_location(title, province)
    severity, value = severity_of(record)
    timestamp = parse_time(record.get("docpubtime"))
    region_code = PROVINCE_CODES.get(province, DEFAULT_REGION)
    external_id = str(record.get("docid") or record.get("id") or f"{title}-{timestamp}")
    record_id = "CNEB-" + re.sub(r"[^0-9A-Za-z_-]", "", external_id)
    name = warning_name(record)
    event_name = name if name.endswith("预警") else name + "预警"
    return {
        "recordId": record_id,
        "eventName": f"国家应急广播 · {event_name}",
        "title": title,
        "content": content,
        "regionCode": region_code,
        "province": province,
        "city": city,
        "county": county,
        "timestamp": timestamp,
        "reportedAt": record.get("docpubtime") or "",
        "sourceCode": SOURCE_CODE,
        "carrierCode": CARRIER_CODE,
        "disasterCode": DISASTER_CODE,
        "value": value,
        "unit": "级",
        "severity": severity,
        "status": "已关闭" if "解除" in title else "处置中",
        "media": [{"type": "source", "url": record.get("docpuburl", "")}],
    }


def push(items):
    body = json.dumps({"items": items}, ensure_ascii=False).encode("utf-8")
    request = Request(TARGET_URL, data=body, method="POST", headers={"Content-Type": "application/json", "Accept": "application/json"})
    with urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))


def sync_once():
    raw = fetch()
    items = [normalize(item) for item in raw]
    if not items:
        print("国家应急广播暂无预警数据")
        return 0
    result = push(items)
    accepted = result.get("accepted", len(items))
    print(f"国家应急广播：读取 {len(items)} 条，已接入 {accepted} 条")
    return accepted


def main():
    print(f"国家应急广播连接器已启动：每 {INTERVAL} 秒读取 {SOURCE_URL}")
    while True:
        try:
            sync_once()
        except Exception as exc:
            print(f"国家应急广播连接器异常：{exc}")
        if ONCE:
            return
        time.sleep(INTERVAL)


if __name__ == "__main__":
    main()
