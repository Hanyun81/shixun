// 四川地图数据注册文件
// 用于将四川地图JSON数据注册到ECharts中

// 从JSON文件加载四川地图数据
fetch('/static/map/sichuan_map.json')
    .then(response => response.json())
    .then(data => {
        // 注册四川地图到ECharts
        echarts.registerMap('sichuan', data);
        console.log('四川地图注册成功');
    })
    .catch(error => {
        console.error('加载四川地图数据失败:', error);
    });

// 备用方案：如果fetch失败，可以手动注册地图数据
// 这里可以放置四川地图的JSON数据（如果网络加载失败）