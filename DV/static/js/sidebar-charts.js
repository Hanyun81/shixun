// 边栏图表初始化脚本
function initSidebarCharts() {
    // console.log('初始化边栏图表...');
    // console.log('省份数据:', provinceData);
    // console.log('环比数据:', changeData);
    
    // 初始化左侧环比数据统计图表
    initChangeDataChart();
    
    // 初始化房价排行榜图表
    initPriceRankingChart();
    
    // 初始化省份排行榜图表
    initProvinceRankingChart();
    
    // 初始化滚动数据
    initScrollingData();
}

// 初始化房价排行榜图表（echarts_4）
function initPriceRankingChart() {
    if (!provinceData || provinceData.length === 0) {
        console.error('没有省份数据，无法初始化房价排行榜');
        return;
    }
    
    const chartContainer = document.getElementById('echarts_4');
    if (!chartContainer) {
        console.error('找不到房价排行榜容器 #echarts_4');
        return;
    }
    
    try {
        // 获取前5名省份
        const top5Provinces = provinceData
            .sort((a, b) => b.value - a.value)
            .slice(0, 5);
        
        console.log('房价前5名:', top5Provinces);
        
        const myChart = echarts.init(chartContainer);
        
        const option = {
            tooltip: {
                trigger: 'item',
                formatter: "{b}: <br/> {c} 元/㎡ ({d}%)"
            },
            toolbox: {
                show: false,
                feature: {
                    mark: {show: true},
                    dataView: {show: true, readOnly: false},
                    magicType: {
                        show: true,
                        type: ['pie', 'funnel']
                    },
                    restore: {show: true},
                    saveAsImage: {show: true}
                }
            },
            calculable: true,
            series: [
                {
                    name: '房价排名',
                    type: 'pie',
                    color: ['#33b565', '#20cc98', '#20b9cf', '#2089cf', '#205bcf'],
                    radius: [20, 70],
                    center: ['50%', '50%'],
                    roseType: 'area',
                    data: top5Provinces.map(function(item) {
                        return {value: item.value, name: item.name};
                    })
                }
            ]
        };
        
        myChart.setOption(option);
        
        // 响应窗口大小变化
        window.addEventListener('resize', function() {
            myChart.resize();
        });
        
        console.log('房价排行榜图表初始化成功');
        
    } catch (error) {
        console.error('房价排行榜图表初始化错误:', error);
    }
}

// 初始化省份排行榜图表（echarts_5）
function initProvinceRankingChart() {
    if (!provinceData || provinceData.length === 0) {
        console.error('没有省份数据，无法初始化省份排行榜');
        return;
    }

    const chartContainer = document.getElementById('echarts_5');
    if (!chartContainer) {
        console.error('找不到省份排行榜容器 #echarts_5');
        return;
    }

    try {
        // 获取前5名省份
        const top5Provinces = provinceData
            .sort((a, b) => b.value - a.value)
            .slice(0, 5);

        const xData = top5Provinces.map(item => item.name);
        const data = top5Provinces.map(item => item.value);

        console.log('省份排行榜数据:', { xData, data });

        const myChart = echarts.init(chartContainer);

        const option = {
            tooltip: {
                show: "true",
                trigger: 'item',
                backgroundColor: 'rgba(0,0,0,0.4)',
                padding: [8, 10],
                formatter: function(params) {
                    if (params.seriesName != "") {
                        return params.name + ' ：  ' + params.value + ' 元/m²';
                    }
                },
            },
            grid: {
                borderWidth: 0,
                top: 20,
                bottom: 35,
                left: 40,
                right: 10,
                containLabel: true,
            },
            xAxis: {
                type: 'value',
                min: 0,
                axisTick: {
                    show: false
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: 'rgba(255,255,255,0.2)',
                    }
                },
                splitLine: {
                    show: true,
                    lineStyle: {
                        color: 'rgba(255,255,255,0.1)',
                    }
                },
                axisLabel: {
                    textStyle: {
                        color: '#bac0c0',
                        fontWeight: 'normal',
                        fontSize: '12',
                    },
                    formatter: function(value) {
                        return value / 1000 + 'k';
                    },
                },
            },
            yAxis: [{
                type: 'category',
                inverse: true,
                axisTick: {
                    show: false
                },
                axisLine: {
                    show: true,
                    lineStyle: {
                        color: 'rgba(255,255,255,0.2)',
                    }
                },
                axisLabel: {
                    inside: false,
                    textStyle: {
                        color: '#bac0c0',
                        fontWeight: 'normal',
                        fontSize: '12',
                    },
                },
                data: xData,
            }],
            series: [{
                type: 'bar',
                itemStyle: {
                    normal: {
                        show: true,
                        color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
                            offset: 0,
                            color: '#00c0e9'
                        }, {
                            offset: 1,
                            color: '#3b73cf'
                        }]),
                        barBorderRadius: 50,
                        borderWidth: 0,
                    },
                    emphasis: {
                        shadowBlur: 15,
                        shadowColor: 'rgba(105,123, 214, 0.7)'
                    }
                },
                zlevel: 2,
                barWidth: '40%',
                data: data,
            }]
        };

        myChart.setOption(option);

        // 响应窗口大小变化
        window.addEventListener('resize', function() {
            myChart.resize();
        });

        console.log('省份排行榜图表初始化成功');

    } catch (error) {
        console.error('省份排行榜图表初始化错误:', error);
    }
}

// 初始化滚动数据
function initScrollingData() {
    if (!provinceData || provinceData.length === 0) {
        console.error('没有省份数据，无法初始化滚动数据');
        return;
    }
    
    const scrollingData = document.getElementById('scrollingData');
    if (!scrollingData) {
        console.error('找不到滚动数据容器 #scrollingData');
        return;
    }
    
    try {
        // 获取前5名省份
        const top5Provinces = provinceData
            .sort((a, b) => b.value - a.value)
            .slice(0, 5);
        
        const dataString = top5Provinces.map(function(item) {
            return `<span>${item.name}: ${item.value} 元/㎡</span>`;
        }).join('');
        
        scrollingData.innerHTML = dataString;
        
        // 使数据滚动
        function scrollData() {
            var scrollWidth = scrollingData.scrollWidth;
            var currentScrollLeft = scrollingData.scrollLeft;
            if (currentScrollLeft < scrollWidth) {
                scrollingData.scrollLeft++;
            } else {
                scrollingData.scrollLeft = 0;
            }
        }
        
        // 清除之前的定时器
        if (window.scrollInterval) {
            clearInterval(window.scrollInterval);
        }
        
        // 设置新的定时器
        window.scrollInterval = setInterval(scrollData, 100);
        
        console.log('滚动数据初始化成功');
        
    } catch (error) {
        console.error('滚动数据初始化错误:', error);
    }
}

// 更新边栏图表数据
function updateSidebarCharts(newProvinceData, newChangeData) {
    console.log('更新边栏图表数据:', { newProvinceData, newChangeData });
    
    // 更新全局数据
    provinceData = newProvinceData;
    changeData = newChangeData;
    
    // 重新初始化所有边栏图表
    initSidebarCharts();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 等待数据加载完成
    setTimeout(initSidebarCharts, 1000);
});

// 初始化左侧环比数据统计图表（echarts_1）
function initChangeDataChart() {
    if (!changeData || changeData.length === 0) {
        console.error('没有环比数据，无法初始化环比统计图表');
        return;
    }
    
    const chartContainer = document.getElementById('echarts_1');
    if (!chartContainer) {
        console.error('找不到环比统计图表容器 #echarts_1');
        return;
    }
    
    try {
        // 当前显示的数据索引
        let currentIndex = changeData.length - 1;
        const visibleCount = 10; // 每次显示的数据条数
        
        const myChart = echarts.init(chartContainer);
        
        // ECharts 配置
        const option = {
            backgroundColor: 'rgba(0,0,0,0)',
            tooltip: {
                trigger: 'item',
                formatter: "{b}: {c} (%)"
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'value',
                axisLine: {
                    lineStyle: {
                        color: '#fff'
                    }
                }
            },
            yAxis: {
                type: 'category',
                data: changeData.slice(currentIndex - visibleCount + 1, currentIndex + 1).map(function(item) { 
                    return item.name; 
                }),
                axisLine: {
                    lineStyle: {
                        color: '#fff'
                    }
                }
            },
            series: [
                {
                    name: '房产数据环比',
                    type: 'bar',
                    data: changeData.slice(currentIndex - visibleCount + 1, currentIndex + 1).map(function(item) { 
                        return item.value; 
                    }),
                    itemStyle: {
                        normal: {
                            color: function(params) {
                                // 根据数据值动态设置颜色
                                return params.value > 1.5 ? '#ff4d4f' : '#20b9cf';
                            }
                        }
                    }
                }
            ]
        };
        
        // 使用刚指定的配置项和数据显示图表
        myChart.setOption(option);
        
        // 响应窗口大小变化
        window.addEventListener('resize', function() {
            myChart.resize();
        });
        
        // 自动滚动效果
        setInterval(function() {
            currentIndex = (currentIndex - 1 + changeData.length) % changeData.length;
            var newData = changeData.slice(currentIndex - visibleCount + 1, currentIndex + 1);
            myChart.setOption({
                yAxis: {
                    data: newData.map(function(item) { return item.name; })
                },
                series: [
                    {
                        data: newData.map(function(item) { return item.value; })
                    }
                ]
            });
        }, 1000); // 每1秒滚动一次
        
        console.log('环比数据统计图表初始化成功');
        
    } catch (error) {
        console.error('环比数据统计图表初始化错误:', error);
    }
}

// 导出函数供其他脚本使用
window.initSidebarCharts = initSidebarCharts;
window.updateSidebarCharts = updateSidebarCharts;
