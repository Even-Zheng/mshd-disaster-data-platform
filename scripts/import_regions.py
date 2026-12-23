#!/usr/bin/env python3
"""Import the supplied region_code(1).xls family into a compact JSON index.

The source workbook is split across nine worksheets. The system only needs a
searchable demonstration index in the browser, so this command keeps one row
per village up to --limit and writes province/city/county statistics alongside
it. Remove --limit when a full local index is required.
"""
import argparse
import json
from collections import Counter
from pathlib import Path

import xlrd

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("--output", type=Path, default=Path("data/regions.sample.json"))
parser.add_argument("--stats", type=Path, default=Path("data/region_stats.json"))
parser.add_argument("--limit", type=int, default=5000)
args = parser.parse_args()

rows = []
province_counts = Counter()
city_counts = Counter()
county_counts = Counter()
book = xlrd.open_workbook(str(args.source), on_demand=True)
for sheet in book.sheets():
    for index in range(1, sheet.nrows):
        values = sheet.row_values(index)
        if len(values) < 6:
            continue
        rid, province, city, county, town, village = [str(x).strip() for x in values[:6]]
        if not rid or rid == "" or not rid.isdigit():
            continue
        province_counts[province] += 1
        city_counts[city] += 1
        county_counts[county] += 1
        if len(rows) < args.limit:
            rows.append({"id": rid.zfill(12), "province": province, "city": city, "county": county, "town": town, "village": village})
book.release_resources()
args.output.parent.mkdir(parents=True, exist_ok=True)
args.output.write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")
stats = {
    "source": str(args.source),
    "totalRows": sum(province_counts.values()),
    "shownRows": len(rows),
    "provinceCount": len(province_counts),
    "cityCount": len(city_counts),
    "countyCount": len(county_counts),
    "provinces": [{"name": k, "count": v} for k, v in province_counts.most_common()],
    "cities": [{"name": k, "count": v} for k, v in city_counts.most_common(100)],
}
args.stats.write_text(json.dumps(stats, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"写入 {args.output}：{len(rows)} 条示例，共统计 {stats['totalRows']} 条")
