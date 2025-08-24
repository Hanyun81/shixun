# 中国房价数据可视化系统

## 📖 项目简介

基于Django框架的中国房价数据可视化系统，提供中国各省份和四川各地区的房价数据展示、分析和可视化功能。

## ✨ 主要功能

- 🏠 **房价数据展示**：中国各省份和四川各地区的房价数据可视化
- 📊 **数据可视化**：使用ECharts实现交互式地图和图表展示
- ⏰ **时间筛选**：支持按月份查看不同时间点的房价数据
- 🔄 **动态更新**：边栏图表随数据变化自动更新
- 📈 **数据爬取**：自动爬取房价数据并导入数据库
- 🎯 **缓存机制**：提高数据加载速度和用户体验

## 🚀 快速开始

### 环境要求
- Python 3.7+
- MySQL 5.7+
- Django 3.0+

### 安装步骤

1. **克隆项目**
```bash
git clone [项目地址]
cd djangoProject1_group1
```

2. **创建虚拟环境**
```bash
python -m venv venv
# Windows
venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

3. **安装依赖**
```bash
pip install django pymysql selenium
```

4. **配置数据库**
```python
# settings.py
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'data',
        'USER': 'root',
        'PASSWORD': '123456',
        'HOST': '127.0.0.1',
        'PORT': '3306',
    }
}
```

5. **数据库迁移**
```bash
python manage.py makemigrations
python manage.py migrate
```

6. **启动服务器**
```bash
python manage.py runserver
```

7. **访问应用**
- 首页: http://localhost:8000/DV/
- 中国数据: http://localhost:8000/DV/show/
- 四川数据: http://localhost:8000/DV/sichuan/

## 📁 项目结构

```
djangoProject1_group1/
├── DV/                          # 主应用
│   ├── static/                  # 静态资源
│   ├── templates/              # 模板文件
│   ├── scraper/                # 数据爬取模块
│   ├── models.py               # 数据模型
│   ├── views.py                # 视图函数
│   └── urls.py                 # URL配置
├── djangoProject1_group1/      # Django项目配置
└── manage.py                   # Django管理脚本
```

## 🔧 核心模块

### 数据爬取模块
```bash
# 爬取网页数据
python DV/scraper/main.py

# 导入CSV文件
python DV/scraper/main.py path/to/your/file.csv
```

### 数据可视化模块
- **中国地图页面**: 展示中国各省份房价数据
- **四川地图页面**: 展示四川各地区房价数据
- **时间筛选**: 支持按月份查看不同时间点的数据

### API接口
- `GET /DV/api/dynamic_data` - 获取动态数据
- `GET /DV/api/available_dates` - 获取可用时间列表

## 🧪 测试页面

- **地图调试**: `/DV/map_debug/`
- **时间测试**: `/DV/date_test/`
- **边栏测试**: `/DV/sidebar_test/`

## 📊 数据模型

```python
class ChinaHousePrice(models.Model):
    city = models.CharField(max_length=10)      # 城市名
    price = models.IntegerField()               # 房价
    change = models.FloatField()                # 环比变化
    province = models.CharField(max_length=10)  # 省份名
    date = models.DateField()                   # 日期
```

## 🛠️ 技术栈

### 后端
- Django 3.0+
- MySQL 5.7+
- Selenium (爬虫)

### 前端
- ECharts 5.0+
- jQuery 2.1.1+
- CSS3 + 响应式设计

## 📚 详细文档

- [项目依赖关系图](DV/项目依赖关系图.md)
- [完整项目文档](DV/项目文档.md)
- [爬虫使用说明](DV/scraper/README.md)
- [时间切换功能说明](DV/时间切换功能说明.md)

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目维护者: 实训一组
- 邮箱: [your-email@example.com]
- 项目地址: [GitHub Repository URL]

---

**注意**: 本项目仅供学习和研究使用，请遵守相关法律法规和网站使用条款。 