# map 应用项目文档

## 0. 项目启动

项目自带虚拟环境，可根据命令行快速使用或start.bat快速启动：
- 激活虚拟环境：
  - 首先进入项目地址 `\djangoProject1_group1`
  - 然后运行 `.\venv\Scripts\activate`
  - 如若命令行左侧显示 `(venv)` 则正确
- 启动 Django 项目：
  - 然后运行 `python manage.py runserver`
  - 最后进入 `http://127.0.0.1:8000/DV/show`

## 1. 项目设计与功能概述

本 map 应用为中国二手住宅房平均房价数据可视化与分析系统，主要功能包括：
- 展示中国各省份平均房价及其变化趋势
- 四川省各地区房价的详细展示
- 通过爬虫抓取最新房价数据并入库
- 提供 RESTful API 供前端可视化调用
- 交互式地图与数据趋势分析页面

## 2. 爬虫简介

爬虫位于 `scraper/main.py`，主要功能如下：
- 使用 Selenium 自动化抓取 [中国房价行情网](https://www.creprice.cn/rankprice/sale/11.html) 的全国城市房价数据
- 数据抓取后进行清洗，标准化省份名称
- 清洗后的数据写入 MySQL 数据库（表 `map_chinahouseprice`）
- 支持文件单独写入与数据去重
- 配置文件 `scraper/config.py` 可自定义数据源和数据库连接

## 3. 数据模型

`models.py` 定义了核心数据模型 `ChinaHousePrice`，字段如下：
- `city`：城市名
- `price`：房价（元/㎡）
- `change`：环比变化（%）
- `province`：省份名
- `date`：数据日期

唯一性约束：`city` + `date`。

## 4. 主要视图与数据接口

### 4.1 普通视图
- `show(request)`：渲染全国房价概览页面，聚合各省平均房价与变化数据，传递给前端模板 `show.html`。
- `sichuan(request)`：渲染四川省房价页面。
- `trend(request)`：渲染房价趋势分析页面。
-
注：后面的视图用于其他的可视化实现方式，比如 `date_test(request)`，用于测试数据是否正确传入页面。

### 4.2 数据API（基于 Django CBV）
- `/sichuan_map/`：直接将数据在 render 中以 context 格式传入

注：以下 api 接口用在其他视图，以满足不同数据格式需求
- `api/available_dates`：返回可用的房价数据日期列表
- `api/region-tree`: 返回省份树结构数据

## 5. 主要模板文件说明

- `index.html`：全局基础模板，定义了导航栏、样式与页面结构，供 `show.html`、`sichuan.html` 等继承。
- `show.html`：全国房价数据分析概览页，核心数据可视化页面，包含地图、环比统计、房价前五等模块，数据由后端渲染注入。
- `sichuan.html`：四川省房价详情页。
- `trend.html`：房价趋势分析页，展示全国及各省房价变化趋势图表。

## 6. 数据流与交互流程

1. **数据采集**：爬虫定期抓取房价数据，写入数据库。
2. **后端聚合**：`show` 视图聚合各省房价与变化，序列化为 JSON 传递给模板。
3. **前端渲染**：`show.html` 通过 ECharts 等 JS 库渲染地图与统计图表，支持页面跳转与交互。
4. **API 支持**：前端可通过 API 获取原始或聚合数据，支持二次开发。


如需详细代码说明或接口参数示例，可进一步补充。