
# Create your views here.

import json
import os
import numpy as np
from datetime import datetime, timedelta

from django.db.models import *
from django.http import JsonResponse
from django.shortcuts import render
from django.views import View

from djangoProject1_group1 import settings
from .models import ChinaHousePrice


def index(request):
    return render(request, 'index.html')


def show(request):
    """
    前端需要数据：城市房价的环比变化、省份房价的均价
    支持按月份筛选数据
    """

    # 获取时间参数，默认为最新月份
    target_date = request.GET.get('date', None)

    # 如果没有指定时间，获取最新的数据时间
    if not target_date:
        latest_date = ChinaHousePrice.objects.order_by('-date').first()
        if latest_date:
            target_date = latest_date.date
        else:
            return render(request, 'show.html', {
                'province_data': '[]',
                'change_data': '[]',
                'current_date': None
            })


    # 获取省份平均房价
    province_data = list(ChinaHousePrice.objects.filter(
        date=target_date
    ).values('province').annotate(
        avg_price=Avg('price')
    ).values_list('province', 'avg_price'))

    province_data = [{'name': p, 'value': round(price, 2)} for p, price in province_data]

    # 获取环比变化数据
    change_data = [{'name': item['province'], 'value': item['change']}
                   for item in ChinaHousePrice.objects.filter(date=target_date).values('province', 'change')]

    return render(request, 'show.html', {
        'province_data': json.dumps(province_data, ensure_ascii=False),
        'change_data': json.dumps(change_data, ensure_ascii=False),
        'current_date': target_date.strftime('%Y-%m-%d') if hasattr(target_date, 'strftime') else str(target_date)
    })


def sichuan(request):
    """
    前端需要数据：四川城市的环比变化、四川城市的均价
    支持按时间筛选数据
    """
    
    # 获取时间参数，默认为最新月份
    target_date = request.GET.get('date', None)
    
    # 如果没有指定时间，获取最新的数据时间
    if not target_date:
        latest_date = ChinaHousePrice.objects.filter(province="四川省").order_by('-date').first()
        if latest_date:
            target_date = latest_date.date
        else:
            # 如果没有数据，返回空结果
            return render(request, 'sichuan.html', {
                'province_data': json.dumps([], ensure_ascii=False),
                'change_data': json.dumps([], ensure_ascii=False),
                'current_date': None
            })

        # 获取四川城市数据
        sichuan_data = list(ChinaHousePrice.objects.filter(
            province="四川省", date=target_date
        ).values_list('city', 'price', 'change'))

        # 处理数据格式
        province_data = [{'name': city, 'value': price} for city, price, _ in sichuan_data]
        change_data = [{'name': city, 'value': change} for city, _, change in sichuan_data]

        return render(request, 'sichuan.html', {
            'province_data': json.dumps(province_data, ensure_ascii=False),
            'change_data': json.dumps(change_data, ensure_ascii=False),
            'current_date': target_date.strftime('%Y-%m-%d') if hasattr(target_date, 'strftime') else str(target_date)
        })


def date_test(request):
    """时间筛选测试页面"""
    return render(request, 'date_test.html')


def map_debug(request):
    """地图调试页面"""
    return render(request, 'map_debug.html')


def sidebar_test(request):
    """边栏图表测试页面"""
    return render(request, 'sidebar_test.html')


def trend(request):
    """
    房价趋势分析主页面
    """
    # 获取可用的月份列表
    available_dates = ChinaHousePrice.objects.dates('date', 'month', order='DESC')[:5]  # 最近5个月

    return render(request, 'trend.html', {
        'available_dates': [d.strftime('%Y-%m') for d in available_dates],
        'provinces': ChinaHousePrice.objects.values_list('province', flat=True).distinct(),
    })


def generate_date_sequence(start_dt, end_dt):
    """
    生成完整的时间序列
    """
    dates = []
    current = start_dt
    while current <= end_dt:
        dates.append(current)
        # 下一个月
        if current.month == 12:
            current = current.replace(year=current.year + 1, month=1)
        else:
            current = current.replace(month=current.month + 1)
    return dates


def get_region_trend_data(region, all_dates):
    """
    获取单个地区的趋势数据，并进行插值处理
    """
    # 判断地区类型
    if '#' in region:
        # 省份格式: 四川省#province
        region_type = 'province'
        region_name = region.split('#')[0]
    else:
        # 城市格式: 宜宾市
        region_type = 'city'
        region_name = region

    # 构建查询条件
    if region_type == 'province':
        # 省份数据 - 计算该省份所有城市的平均值
        query = Q(province=region_name)
        price_field = 'price'
    else:
        # 城市数据
        query = Q(city=region_name)
        price_field = 'price'

    # 获取原始数据
    raw_data = ChinaHousePrice.objects.filter(query).values(
        'date', price_field, 'change'
    ).order_by('date')

    # 转换为按月份索引的字典
    data_dict = {}
    for item in raw_data:
        date_key = item['date'].strftime('%Y-%m')
        if region_type == 'province':
            # 对于省份，需要累积计算平均值
            if date_key not in data_dict:
                data_dict[date_key] = {'prices': [], 'changes': []}
            data_dict[date_key]['prices'].append(float(item[price_field]))
            data_dict[date_key]['changes'].append(float(item['change']))
        else:
            data_dict[date_key] = {
                'price': float(item[price_field]),
                'change': float(item['change'])
            }

    # 对于省份数据，计算月平均值
    if region_type == 'province':
        for date_key in data_dict:
            avg_price = np.mean(data_dict[date_key]['prices'])
            avg_change = np.mean(data_dict[date_key]['changes'])
            data_dict[date_key] = {
                'price': avg_price,
                'change': avg_change
            }

    # 生成完整的时间序列数据（带插值）
    prices = []
    changes = []
    interpolated_flags = []  # 标记哪些点是插值的

    for dt in all_dates:
        date_key = dt.strftime('%Y-%m')
        if date_key in data_dict:
            prices.append(data_dict[date_key]['price'])
            changes.append(data_dict[date_key]['change'])
            interpolated_flags.append(False)
        else:
            # 数据缺失，进行插值
            interpolated_price = linear_interpolate(data_dict, date_key, 'price')
            interpolated_change = linear_interpolate(data_dict, date_key, 'change')
            prices.append(interpolated_price)
            changes.append(interpolated_change)
            interpolated_flags.append(True)

    return {
        'name': region_name,
        'type': region_type,
        'prices': prices,
        'changes': changes,
        'interpolated': interpolated_flags,
        'original_data_points': len([f for f in interpolated_flags if not f])
    }


def linear_interpolate(data_dict, target_date, field):
    """
    线性插值函数
    """
    target_dt = datetime.strptime(target_date, '%Y-%m')

    # 找到目标日期前后的数据点
    before_data = {}
    after_data = {}

    for date_key, values in data_dict.items():
        current_dt = datetime.strptime(date_key, '%Y-%m')
        if current_dt < target_dt:
            if not before_data or current_dt > datetime.strptime(before_data['date'], '%Y-%m'):
                before_data = {'date': date_key, 'value': values[field]}
        elif current_dt > target_dt:
            if not after_data or current_dt < datetime.strptime(after_data['date'], '%Y-%m'):
                after_data = {'date': date_key, 'value': values[field]}

    # 进行插值计算
    if before_data and after_data:
        before_dt = datetime.strptime(before_data['date'], '%Y-%m')
        after_dt = datetime.strptime(after_data['date'], '%Y-%m')
        target_dt = datetime.strptime(target_date, '%Y-%m')

        total_span = (after_dt - before_dt).days
        target_span = (target_dt - before_dt).days

        if total_span > 0:
            ratio = target_span / total_span
            interpolated_value = before_data['value'] + (after_data['value'] - before_data['value']) * ratio
            return round(interpolated_value, 2)

    # 如果无法插值，返回前后数据的平均值或最后一个已知值
    if before_data:
        return before_data['value']
    elif after_data:
        return after_data['value']
    else:
        return 0  # 没有数据时返回0


def get_trend_data(request):
    """
    API接口：获取趋势数据
    """
    regions = request.GET.getlist('regions[]')  # 支持多地区选择
    start_date = request.GET.get('start_date')
    end_date = request.GET.get('end_date')

    if not regions:
        return JsonResponse({'error': '请选择至少一个地区'}, status=400)

    # 解析时间范围
    if start_date and end_date:
        start_dt = datetime.strptime(start_date, '%Y-%m')
        end_dt = datetime.strptime(end_date, '%Y-%m')
    else:
        # 默认最近5个月
        end_dt = datetime.now()
        start_dt = end_dt - timedelta(days=120)

    # 生成完整的时间序列
    all_dates = generate_date_sequence(start_dt, end_dt)
    date_strs = [dt.strftime('%Y-%m') for dt in all_dates]

    # 为每个地区获取数据
    series_data = []
    for region in regions:
        region_data = get_region_trend_data(region, all_dates)
        series_data.append(region_data)

    return JsonResponse({
        'dates': date_strs,
        'series': series_data
    })


def format_trend_data(data, region_type):
    """
    格式化趋势数据为ECharts需要的格式
    """
    if region_type == 'national':
        # 全国数据格式
        dates = sorted(set(item['date'].strftime('%Y-%m') for item in data))
        prices = [float(item['avg_price']) for item in data]
        changes = [float(item['avg_change']) for item in data]

        return {
            'dates': dates,
            'series': [
                {'name': '平均房价', 'type': 'line', 'data': prices},
                {'name': '环比变化', 'type': 'line', 'data': changes, 'yAxisIndex': 1}
            ]
        }

    elif region_type == 'province':
        # 省份数据格式 - 多城市对比
        cities_data = {}
        dates = set()

        for item in data:
            city = item['city']
            date_str = item['date'].strftime('%Y-%m')
            dates.add(date_str)

            if city not in cities_data:
                cities_data[city] = []

            cities_data[city].append(float(item['avg_price']))

        dates = sorted(dates)
        series = []
        for city, prices in cities_data.items():
            series.append({
                'name': city,
                'type': 'line',
                'data': prices
            })

        return {
            'dates': dates,
            'series': series
        }

    else:
        # 城市数据格式
        city_data = {}
        for item in data:
            date_str = item['date'].strftime('%Y-%m')
            if item['city'] not in city_data:
                city_data[item['city']] = {'prices': [], 'changes': []}

            city_data[item['city']]['prices'].append(float(item['price']))
            city_data[item['city']]['changes'].append(float(item['change']))

        dates = sorted(set(item['date'].strftime('%Y-%m') for item in data))
        series = []
        for city, data_dict in city_data.items():
            series.extend([
                {'name': f'{city}-房价', 'type': 'line', 'data': data_dict['prices']},
                {'name': f'{city}-环比', 'type': 'line', 'data': data_dict['changes'], 'yAxisIndex': 1}
            ])

        return {
            'dates': dates,
            'series': series
        }


def get_region_tree(request):
    """
    获取完整的区域树形结构数据
    """
    # 获取所有省份
    provinces = ChinaHousePrice.objects.values_list('province', flat=True).distinct()

    region_tree = []
    for province in provinces:
        # 获取该省份下的所有城市
        cities = ChinaHousePrice.objects.filter(
            province=province
        ).exclude(city__isnull=True).exclude(city='').values_list('city', flat=True).distinct()

        province_node = {
            'name': province,
            'value': province,
            'type': 'province',
            'children': [{'name': city, 'value': city, 'type': 'city'} for city in cities]
        }
        region_tree.append(province_node)

    return JsonResponse({'regions': region_tree})


class HousePriceData(View):
    def get(self, request):
        # 查询所有房价数据
        data = list(ChinaHousePrice.objects.all().values())
        response = JsonResponse(data, safe=False)
        response["Access-Control-Allow-Origin"] = "*"
        response["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
        response["Access-Control-Allow-Headers"] = "Content-Type"
        return JsonResponse(data, safe=False)


class ProvinceHousePriceData(View):
    def get(self, request):
        # 按省份分组并计算每个省份城市的平均房价
        province_averages = ChinaHousePrice.objects.values('province').annotate(
            avg_price=Avg('price')
        ).order_by('province')

        # 将结果转换为字典列表，方便前端处理
        data = []
        for item in province_averages:
            data.append({
                'province': item['province'],
                'price': item['avg_price']
            })

        data = json.dumps(data)

        # 设置 safe=False 允许返回列表（默认只接受字典）
        response = JsonResponse(data, safe=False)
        response["Access-Control-Allow-Origin"] = "*"
        response["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
        response["Access-Control-Allow-Headers"] = "Content-Type"
        return JsonResponse(data, safe=False)


class ProvinceChangeData(View):
    def get(self, request):
        # 按省份分组并计算每个省份城市的平均变化
        province_averages = ChinaHousePrice.objects.values('province').annotate(
            avg_change=Avg('change')
        ).order_by('province')

        # 将结果转换为字典列表，方便前端处理
        data = []
        for item in province_averages:
            data.append({
                'province': item['province'],
                'change': item['avg_change']
            })

        data = json.dumps(data)

        response = JsonResponse(data, safe=False)
        response["Access-Control-Allow-Origin"] = "*"
        response["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
        response["Access-Control-Allow-Headers"] = "Content-Type"
        return JsonResponse(data, safe=False)


class AvailableDatesAPI(View):
    """获取可用的数据时间列表"""
    
    def get(self, request):
        # 获取所有可用的日期
        dates = ChinaHousePrice.objects.values_list('date', flat=True).distinct().order_by('-date')
        
        # 转换为字符串格式
        date_list = [date.strftime('%Y-%m-%d') for date in dates]
        
        response_data = {
            'dates': date_list,
            'latest_date': date_list[0] if date_list else None,
            'total_dates': len(date_list)
        }
        
        response = JsonResponse(response_data, safe=False)
        response["Access-Control-Allow-Origin"] = "*"
        response["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
        response["Access-Control-Allow-Headers"] = "Content-Type"
        return response


class PHPDictData(View):
    def get(self, request):
        # 获取省份和平均价格，直接转换为value_dict格式
        stats = (
            ChinaHousePrice.objects
            .values('province')
            .annotate(
                avg_price=Avg('price'),
                max_price=Max('price'),
                min_price=Min('price'),
                city_count=Count('city')
            )
            .order_by('province')
        )

        result = {
            item['province']: {
                'avg_price': round(item['avg_price'], 2),
                'max_price': item['max_price'],
                'min_price': item['min_price'],
                'city_count': item['city_count']
            }
            for item in stats
        }

        return JsonResponse(result, json_dumps_params={'ensure_ascii': False})

