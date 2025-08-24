console.log('map-init.js 文件已加载');

async function initChinaMap() {
    // 注册地图数据
    try {
    const res = await fetch("{% static '/map/china_map.json' %}");
    const geojson = await res.json();
    echarts.registerMap('china', geojson);
    console.log('中国地图注册成功');
} catch (e) {
    console.error('中国地图注册失败:', e);
}

    console.log('初始化中国地图...');

    // 检查数据是否存在
    if (!provinceData || provinceData.length === 0) {
        console.error('没有省份数据，无法初始化地图');
        return;
    }

    // 获取地图容器
    const mapContainer = document.getElementById('map');
    if (!mapContainer) {
        console.error('找不到地图容器 #map');
        return;
    }

    try {
        // 初始化ECharts实例
        const myChart = echarts.init(mapContainer);

        // 计算数据范围
        const values = provinceData.map(item => item.value);
        const minValue = Math.min(...values);
        const maxValue = Math.max(...values);

        console.log('数据范围:', { minValue, maxValue, values });

        // 配置地图选项
        var option = {
            title: {
                text: '',
                left: 'center'
            },
            tooltip: {
                trigger: 'item',
                formatter: function(params){
                    var val = (typeof params.value === 'number' && isFinite(params.value)) ? params.value + ' 元/㎡' : '无数据';
                    return params.name + ': ' + val;
                }
            },
            visualMap: {
                type: 'continuous',
                min: minValue,
                max: maxValue,
                left: 'left',
                bottom: 10,
                text: ['高', '低'],
                calculable: true,
                inRange: { color: ['#e0f3f8', '#abd9e9', '#74add1', '#4575b4', '#313695'] }, // 将颜色渐变改为与四川地图一致
                textStyle: { color: '#ffffff' }
            },
            series: [{
                name: '平均房价',
                type: 'map',
                map: 'china', // 使用'china'作为地图类型
                roam: true, // 允许缩放和拖动，如果你希望保持不变，可以设置为false
                label: {
                    show: true,
                    color: '#444',
                    fontSize: 10,
                    lineHeight: 14
                },
                data: provinceData
            }]
        };

        // 设置配置项
        myChart.setOption(option);

        // 响应窗口大小变化
        window.addEventListener('resize', function() {
            myChart.resize();
        });

        console.log('中国地图初始化成功');

    } catch (error) {
        console.error('中国地图初始化错误:', error);
        mapContainer.innerHTML = `<p style="color:red; text-align:center; padding:20px;">地图加载失败: ${error.message}</p>`;
    }
}

// 页面加载完成后初始化地图
document.addEventListener('DOMContentLoaded', function() {
    // 等待ECharts和地图数据加载完成
    setTimeout(initChinaMap, 1000);
});

// 导出函数供其他脚本使用
window.initChinaMap = initChinaMap;
