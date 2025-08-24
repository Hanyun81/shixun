SCRAPER_CONFIG = {
    'database': {
        'host': '127.0.0.1',
        'port': 3306,
        'user': 'root',
        'password': '123456',
        'database': 'data'
    },
    'sources': [
        {
            'name': '城市二手房均价',
            'url': 'https://www.creprice.cn/rankprice/sale/11.html',
            'type': 'house_price',
            'schedule': 'monthly'
        }
    ]
}