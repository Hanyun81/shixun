from django.urls import path
from . import views

app_name = 'DV'

urlpatterns = [
    path("", views.index, name="index"),

    path('show/', views.show, name="show"),
    path('sichuan_map/', views.sichuan_map, name="sichuan_map"),
    path('china_map/', views.china_map, name="china_map"),
    path('sichuan/', views.sichuan, name="sichuan"),

    path('api/house_price', views.HousePriceData.as_view(), name="houseprice"),
    path('api/province_house_price', views.ProvinceHousePriceData.as_view(), name="provinceceprice"),
    path('api/province_change_price', views.ProvinceChangeData.as_view(), name="provincechangeprice"),
    path('api/php_dict_data', views.PHPDictData.as_view(), name="phpddata"),

]