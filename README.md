# 可视化灾情数据管理服务系统

面向应急管理场景的多源灾情数据接入、统一编码、实时预警、空间分析与可视化管理平台。

项目将业务报送、泛在感知、国家应急广播等来源的灾情信息统一转换为 MSHD 2.0 一体化编码，提供驾驶舱、灾情记录、地图分析、通知中心、开放接口和行政区划索引等功能。项目可以在本地离线工作站直接运行，也可以通过连接器持续接入公开实时预警数据。

## 主要功能

- **总览驾驶舱**：记录总量、活跃事件、覆盖行政区划、今日新增、趋势和来源构成。
- **空间分析地图**：全国省级分级设色，支持省级面、城市点位、区县点位、灾情点位、热度光晕和区域排行。
- **空间筛选**：按紧急程度、灾害类型、数据来源和日期范围筛选，可导出当前筛选结果。
- **地图下钻**：点击省份进入城市点位视图，支持返回全国；点击点位打开记录详情。
- **实时通知中心**：新记录自动进入通知区，未读通知显示红点，支持全部已读和详情跳转。
- **国家应急广播接入**：从国家应急广播公开接口读取预警，转换为 MSHD 36 位编码后写入平台。
- **统一编码**：按照需求文档实现 36 位编码：震情码 26 位、来源码 3 位、载体码 1 位、灾情码 6 位。
- **数据管理**：单条录入、批量 JSON/CSV 接入、记录检索、详情抽屉和 CSV 导出。
- **开放接口**：摘要、记录、批量接入、编码解码、行政区划和空间聚合接口。

## 运行环境

- Windows 10/11
- Python 3.9 或更高版本
- 浏览器：Edge、Chrome 或其他现代浏览器

## 新设备运行

完整的新电脑部署、Python 安装、项目下载、端口切换、数据备份、局域网访问和常见问题说明见：

- [新设备运行说明.md](新设备运行说明.md)

项目不依赖第三方 Python 包。Windows 新电脑的最短启动步骤：

~~~powershell
cd C:\mshd-disaster-data-platform
py -3 server.py
~~~

然后打开 http://127.0.0.1:8765/。也可以双击 run.bat 启动服务。

## 快速启动

在 PowerShell 中执行：

~~~powershell
cd C:\mshd-disaster-data-platform
py -3 server.py
~~~

打开 http://127.0.0.1:8765/。

也可以双击 run.bat 启动服务。

## 接入国家应急广播

先启动平台服务，再打开第二个 PowerShell 窗口：

~~~powershell
cd C:\mshd-disaster-data-platform
$env:MSHD_CNEB_SIZE = "100"
$env:MSHD_INTERVAL = "60"
py -3 scripts\cneb_connector.py
~~~

连接器默认读取：https://gdapi.cnr.cn/yjwnews

预警颜色映射为：红色到紧急，橙色到严重，黄色到一般，蓝色到提示。相同 docid 使用 CNEB-<docid> 去重更新。

只同步一次：

~~~powershell
$env:MSHD_ONCE = "1"
py -3 scripts\cneb_connector.py
~~~

## 空间分析接口

空间接口支持 level、severity、disaster、source、province、start 和 end 参数：

~~~powershell
Invoke-RestMethod "http://127.0.0.1:8765/api/spatial?level=city&severity=严重&start=2026-12-22&end=2026-12-22"
~~~

level 可选：

- province：省级面聚合
- city：城市点位聚合
- county：区县点位聚合

省级边界使用项目内置 GeoJSON。记录没有经纬度时，城市和区县点位会使用明确标记的估算位置；后续可以接入更精确的市县级边界和坐标索引。

## API 目录

| 方法 | 接口 | 说明 |
| --- | --- | --- |
| GET | /api/health | 服务健康状态 |
| GET | /api/summary | 驾驶舱摘要、趋势和最新记录 |
| GET | /api/records | 查询记录，支持 q、status、source、since |
| POST | /api/records | 写入一条灾情记录 |
| POST | /api/ingest | 批量接入 items 数组 |
| GET | /api/decode?code=... | 解析 36 位编码 |
| GET | /api/regions | 查询行政区划索引 |
| GET | /api/spatial | 空间过滤和区域聚合 |
| GET | /api/export | 导出 UTF-8 CSV |

## 项目结构

~~~text
disaster-data-platform/
├── index.html                    前端页面
├── app.js                        前端交互和空间分析逻辑
├── styles.css                    页面样式
├── server.py                     Python 标准库 API 服务
├── data/
│   ├── records.json              运行时灾情记录
│   ├── dictionaries.json         分类字典
│   ├── china-provinces.json      省级 GeoJSON
│   ├── regions.sample.json       行政区划检索样例
│   └── province_region_codes.json 省级编码映射
├── scripts/
│   ├── cneb_connector.py         国家应急广播连接器
│   ├── realtime_connector.py     通用 JSON 实时连接器
│   └── import_regions.py         行政区划导入工具
├── run.bat                       启动平台服务
├── run_cneb.bat                  启动国家应急广播接入
├── 新设备运行说明.md             新电脑部署和迁移指南
├── README-项目说明.docx          原始 Word 项目说明
└── README-项目说明-新设备版.docx  含新电脑部署章节的 Word 说明
~~~

## 编码结构

| 编码段 | 长度 | 含义 |
| --- | ---: | --- |
| 震情码 | 26 位 | 行政区划地理信息 12 位加时间 14 位 |
| 来源码 | 3 位 | 数据来源大类和子类 |
| 载体码 | 1 位 | 文字、图像、音频、视频或其他 |
| 灾情码 | 6 位 | 灾害大类、子类和指标 |

## 后续升级建议

- 使用 SQLite 或 PostgreSQL 替代 JSON 文件存储。
- 增加市县级 GeoJSON 和精确坐标索引。
- 增加用户登录、角色权限和接口访问审计。
- 增加数据源健康监控、失败重试和 SSE/WebSocket 推送。
- 增加时间轴播放、点位聚类、台风路径、水雨情和地震图层。

## 项目说明

仓库中提供 README-项目说明.docx 和 README-项目说明-新设备版.docx。后者额外包含新电脑部署、端口切换、数据迁移、局域网访问和常见问题说明，适合作为换机运行手册。
