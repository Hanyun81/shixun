$(function () {

    echarts_1();
  
    map();
  
    echarts_4();
    echarts_5();
    echarts_6();

    function echarts_1() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('echarts_1'));

    // 模拟的房产数据环比
    // var data = [
    // {name: '深圳', value: 2.83},
    // {name: '上海', value: -0.87},
    // {name: '北京', value: 2.56},
    // {name: '厦门', value: 2.52},
    // {name: '广州', value: 4.58},
    // {name: '杭州', value: -3.53},
    // {name: '三亚', value: -2.06},
    // {name: '南京', value: -3.75},
    // {name: '宁波', value: 2.09},
    // {name: '珠海', value: -2.1},
    // {name: '东莞', value: 8.26},
    // {name: '福州', value: -0.46},
    // {name: '天津', value: -12.07},
    // {name: '苏州', value: -2.96},
    // {name: '青岛', value: -6.28},
    // {name: '金华', value: -0.4},
    // {name: '丽水', value: -0.82},
    // {name: '合肥', value: -13.92},
    // {name: '成都', value: 1.61},
    // {name: '台州', value: 1.81},
    // {name: '温州', value: -5.12},
    // {name: '济南', value: 4.36},
    // {name: '无锡', value: -0.14},
    // {name: '西安', value: -0.16},
    // {name: '武汉', value: -1.7},
    // {name: '绍兴', value: 0.04},
    // {name: '榆林', value: -2.27},
    // {name: '嘉兴', value: -4},
    // {name: '海口', value: -4.35},
    // {name: '佛山', value: 4.92},
    // {name: '常州', value: -2.02},
    // {name: '衢州', value: -1.88},
    // {name: '泉州', value: -4.35},
    // {name: '莆田', value: 1.72},
    // {name: '舟山', value: -1.8},
    // {name: '拉萨', value: 3.51},
    // {name: '大理', value: -4.84},
    // {name: '石家庄', value: -4.03},
    // {name: '郑州', value: -3.36},
    // {name: '宁德', value: 2.92},
    // {name: '南昌', value: 4.64},
    // {name: '大连', value: -1.19},
    // {name: '汕头', value: -3.71},
    // {name: '南通', value: -5.12},
    // {name: '扬州', value: -0.9},
    // {name: '昆明', value: -1.76},
    // {name: '漳州', value: 0.59},
    // {name: '重庆', value: -3.88},
    // {name: '南宁', value: -2.44},
    // {name: '湖州', value: -1.67},
    // {name: '泰州', value: -0.72},
    // {name: '太原', value: 0.47},
    // {name: '芜湖', value: -0.92},
    // {name: '湛江', value: 3.49},
    // {name: '长沙', value: -3.16},
    // {name: '邯郸', value: -0.82},
    // {name: '兰州', value: -1.48},
    // {name: '廊坊', value: -1.36},
    // {name: '中山', value: -1.8},
    // {name: '连云港', value: 2.29},
    // {name: '三明', value: -5.1},
    // {name: '唐山', value: -2.16},
    // {name: '秦皇岛', value: -0.55},
    // {name: '惠州', value: 2.98},
    // {name: '哈尔滨', value: 1.78},
    // {name: '沈阳', value: -0.17},
    // {name: '凉山', value: -1.39},
    // {name: '沧州', value: -1.22},
    // {name: '龙岩', value: 1.96},
    // {name: '西宁', value: 1.91},
    // {name: '呼和浩特', value: -3.64},
    // {name: '徐州', value: -4.42},
    // {name: '盐城', value: -5.56},
    // {name: '九江', value: 3.03},
    // {name: '泰安', value: 0.68},
    // {name: '黄山', value: 0.94},
    // {name: '乌鲁木齐', value: 1.12},
    // {name: '长治', value: -1.11},
    // {name: '聊城', value: -3.2},
    // {name: '洛阳', value: -1.6},
    // {name: '陇南', value: 1.31},
    // {name: '长春', value: -0.02},
    // {name: '晋城', value: -0.32},
    // {name: '镇江', value: -3.46},
    // {name: '贵阳', value: -2.15},
    // {name: '日照', value: -1.86},
    // {name: '承德', value: 11.65},
    // {name: '威海', value: 7.61},
    // {name: '绵阳', value: 0.02},
    // {name: '鄂尔多斯', value: -3.82},
    // {name: '南平', value: -3.83},
    // {name: '淄博', value: -2.18},
    // {name: '赣州', value: -1.58},
    // {name: '枣庄', value: -0.54},
    // {name: '马鞍山', value: 1.02},
    // {name: '临沂', value: 0.23},
    // {name: '庆阳', value: -0.78},
    // {name: '烟台', value: -4.71},
    // {name: '德州', value: -0.1},
    // {name: '保定', value: -0.47},
    // {name: '揭阳', value: -0.51},
    // {name: '肇庆', value: -3.88},
    // {name: '宿迁', value: -2.96},
    // {name: '江门', value: -4.4},
    // {name: '咸阳', value: -2.4},
    // {name: '池州', value: -7.44},
    // {name: '天水', value: 0.81},
    // {name: '临汾', value: 0.97},
    // {name: '银川', value: -2.83},
    // {name: '丽江', value: -1.41},
    // {name: '济宁', value: -2.66},
    // {name: '茂名', value: 0.06},
    // {name: '宜昌', value: 1.58},
    // {name: '汕尾', value: -2.02},
    // {name: '梅州', value: 1.77},
    // {name: '蚌埠', value: 0.85},
    // {name: '普洱', value: 0.11},
    // {name: '柳州', value: -0.88},
    // {name: '襄阳', value: -6.59},
    // {name: '吉安', value: -0.79},
    // {name: '伊犁', value: -0.35},
    // {name: '宣城', value: 0.22},
    // {name: '濮阳', value: 0.07},
    // {name: '邢台', value: -0.37},
    // {name: '鹤壁', value: -5.17},
    // {name: '淮安', value: -2.91},
    // {name: '西双版纳', value: -5.37},
    // {name: '衡水', value: -2.45},
    // {name: '广元', value: -4.64},
    // {name: '宜宾', value: -1.55},
    // {name: '吕梁', value: 7.03},
    // {name: '潍坊', value: 0.28},
    // {name: '包头', value: -0.37},
    // {name: '十堰', value: 0.98},
    // {name: '安庆', value: -0.94},
    // {name: '滨州', value: 2.31},
    // {name: '德宏', value: 9.6},
    // {name: '铜陵', value: 3.39},
    // {name: '商洛', value: 0.46},
    // {name: '张家口', value: -3.06},
    // {name: '上饶', value: -2.39},
    // {name: '东营', value: 1.53},
    // {name: '忻州', value: 1.78},
    // ];

    // 当前显示的数据索引
    var currentIndex = changeData.length - 1;
    var visibleCount = 10; // 每次显示的数据条数

    // ECharts 配置
    var option = {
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
            data: changeData.slice(currentIndex - visibleCount + 1, currentIndex + 1).map(function(item) { return item.name; }),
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
                data: changeData.slice(currentIndex - visibleCount + 1, currentIndex + 1).map(function(item) { return item.name; }),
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


        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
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
}

    function map() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('map'));
  		//查询的数据
	// 	var data = [
    //     {name: '上海', value: 62744},
    //     {name: '云南', value: 6701},
    //     {name: '内蒙古', value: 5947.82},
    //     {name: '北京', value: 61795},
    //     {name: '吉林', value: 4901.44},
    //     {name: '四川', value: 6476.89},
    //     {name: '天津', value: 21175},
    //     {name: '宁夏', value: 5694.4},
    //     {name: '安徽', value: 7283.19},
    //     {name: '山东', value: 8408.19},
    //     {name: '山西', value: 6715.09},
    //     {name: '广东', value: 13863.85},
    //     {name: '广西', value: 5198.86},
    //     {name: '新疆', value: 5356.2},
    //     {name: '江苏', value: 11933.38},
    //     {name: '江西', value: 6958.73},
    //     {name: '河北', value: 8477.18},
    //     {name: '河南', value: 6237.88},
    //     {name: '浙江', value: 17195.09},
    //     {name: '海南', value: 23364.5},
    //     {name: '湖北', value: 6269.54},
    //     {name: '湖南', value: 5407.43},
    //     {name: '甘肃', value: 6272.08},
    //     {name: '福建', value: 15045.44},
    //     {name: '西藏', value: 12418},
    //     {name: '贵州', value: 4924.78},
    //     {name: '辽宁', value: 5467.21},
    //     {name: '重庆', value: 10720},
    //     {name: '陕西', value: 7546.8},
    //     {name: '青海', value: 5814.33},
    //     {name: '黑龙江', value: 4654.25}
    // ];



    var option = {
        title: {
            text: '',
            left: 'center'
        },
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c} 元/㎡'
        },
        visualMap: {
            min: 0,
            max: 30000,
            orient: 'horizontal',
            left: 'left',
            bottom: 10,
            text: ['高', '低'],
            calculable: true,
            inRange: {
                color: ['#ff4d4f', '#ff7f27', '#ffcc00', '#ffff00']
            },
            textStyle: {
                color: '#ffffff'
            }
        },
        series: [
            {
                name: '平均房价',
                type: 'map',
                mapType: 'china',
                roam: true, // 不允许缩放和拖动
                label: {
                    show: true,
                    color: '#fff'
                },
                data: provinceData
            }
        ]
    };

        myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }

function echarts_4() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('echarts_4'));

        var top5Provinces = [
        {name: '深圳', value: 70796},
        {name: '上海', value: 62744},
        {name: '北京', value: 61795},
        {name: '厦门', value: 39782},
        {name: '广州', value: 39159}
    ];

    option = {
        tooltip: {
            trigger: 'item',
            formatter: "{b}: <br/> {c} ({d}%)"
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
                name: '排名',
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
    }


        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });

        var scrollingData = document.getElementById('scrollingData');
        var dataString = top5Provinces.map(function(item) {
            return `<span>${item.name}: ${item.value}</span>`;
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

    setInterval(scrollData, 100); // 每100毫秒滚动一次
    }
    function echarts_5() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echarts_5'));

        var xData = function() {
            var data = ['上海','北京','广东','福建','浙江'];

            return data;
        }();

        var data = [62744, 61795, 13863.85, 15045.44, 17195.09]

            option = {
        // backgroundColor: "#141f56",
        tooltip: {
            show: "true",
            trigger: 'item',
            backgroundColor: 'rgba(0,0,0,0.4)', // 背景
            padding: [8, 10], //内边距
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
            containLabel: true, // 确保标签在网格内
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
            inverse: true, // 反转Y轴，使原点在右下角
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


        // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }
})
    function echarts_6() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('echarts_6'));

    // 查询的数据（仅四川省）
    var data = [
        {name: '成都', value: 16000},
        {name: '绵阳', value: 9000},
        {name: '德阳', value: 7000},
        {name: '南充', value: 6200},
        {name: '乐山', value: 5800},
        {name: '宜宾', value: 5500},
        {name: '泸州', value: 5000},
        {name: '达州', value: 4800},
        {name: '内江', value: 4500},
        {name: '遂宁', value: 4300},
        {name: '攀枝花', value: 4200},
        {name: '眉山', value: 4000},
        {name: '广元', value: 3800},
        {name: '资阳', value: 3500},
        {name: '自贡', value: 3300},
        {name: '雅安', value: 3200},
        {name: '巴中', value: 3000},
        {name: '广安', value: 2800},
        {name: '甘孜', value: 2500},
        {name: '凉山', value: 2300}
    ];

    var option = {
        title: {
            text: '四川省平均房价',
            left: 'center'
        },
        tooltip: {
            trigger: 'item',
            formatter: '{b}: {c} 元/㎡'
        },
        visualMap: {
            min: 0,
            max: 20000,
            orient: 'horizontal',
            left: 'left',
            bottom: 10,
            text: ['高', '低'],
            calculable: true,
            inRange: {
                color: ['#ff4d4f', '#ff7f27', '#ffcc00', '#ffff00']
            },
            textStyle: {
                color: '#ffffff'
            }
        },
        series: [
            {
                name: '房价',
                type: 'map', 
                mapType: 'sichuan_map', // 使用四川省地图
                roam: true, // 允许缩放和拖动
                label: {
                    show: true,
                    color: '#fff'
                },
                data: data
            }
        ]
    };

    // 使用刚指定的配置项和数据显示图表。
        myChart.setOption(option);
        window.addEventListener("resize",function(){
            myChart.resize();
        });
    }
