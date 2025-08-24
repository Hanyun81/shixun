
# Create your views here.

import json
import os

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
    前端需要数据：城市的环比变化、省份的均价
    """

    # 获取省份房价数据
    province_averages = ChinaHousePrice.objects.values('province').annotate(
        avg_price=Avg('price')
    ).order_by('province')

    # change_averages = ChinaHousePrice.objects.values('province').annotate(
    #     avg_change=Avg('change')
    # ).order_by('province')

    # 转换为前端需要的格式
    province_data = [
        {'name': item['province'], 'value': round(item['avg_price'], 2)}
        for item in province_averages
    ]

    change_data = [
        {'name': item['province'], 'value': item['change']}
        for item in ChinaHousePrice.objects.values('province', 'change')
    ]

    print(province_data[:5])
    return render(request, 'show.html', {
        'province_data': json.dumps(province_data, ensure_ascii=False),
        'change_data': json.dumps(change_data, ensure_ascii=False)
    })


def sichuan(request):
    return render(request=request,template_name="sichuan.html")


def china_map(request):
    # 读取本地地图JSON文件
    map_path = os.path.join(settings.BASE_DIR, 'map', 'static', 'china_map.json')
    with open(map_path, 'r', encoding='utf-8') as f:
        map_data = json.load(f)

    # 示例数据
    chart_data = [
        {"name": "北京市", "value": 100},
        {"name": "上海市", "value": 200},
        {"name": "广东", "value": 300},
    ]

    return render(request, 'china_map.html', {
        'map_data': json.dumps(map_data),
        'chart_data': json.dumps(chart_data)
    })


def sichuan_map(request):
    return render(request, 'sichuan_map.html')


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