from django.urls import path
from . import views

app_name = 'DV'

urlpatterns = [
    path("", views.index, name="index"),

    path('show/', views.show, name="show"),    # 主界面，默认中国地图
    path('sichuan/', views.sichuan, name="sichuan"),
    path('trend/', views.trend, name='trend'),    # 房价趋势图

    # 测试页面
    path('date_test/', views.date_test, name="date_test"),
    path('map_debug/', views.map_debug, name="map_debug"),
    path('sidebar_test/', views.sidebar_test, name="sidebar_test"),

    # 原有API接口（因streamlit地图效果不佳，弃用中）
    path('api/house_price', views.HousePriceData.as_view(), name="houseprice"),
    path('api/province_house_price', views.ProvinceHousePriceData.as_view(), name="provinceceprice"),
    path('api/province_change_price', views.ProvinceChangeData.as_view(), name="provincechangeprice"),
    path('api/php_dict_data', views.PHPDictData.as_view(), name="phpddata"),

    path('api/available_dates', views.AvailableDatesAPI.as_view(), name="available_dates"),    # 月份选择器API

    path('api/region-tree/', views.get_region_tree, name='region_tree'),    # 地区树API
    path('api/trend-data/', views.get_trend_data, name='trend_data'),   # 房价趋势API

]