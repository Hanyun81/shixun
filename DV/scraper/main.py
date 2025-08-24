import csv
import logging
import time
import re
import sys
import os
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import pymysql
from config import SCRAPER_CONFIG


class DataScraper:
    def __init__(self, source_config):
        self.source_config = source_config
        # 从配置文件获取数据库配置
        self.db_config = SCRAPER_CONFIG['database']
        # 从配置文件获取数据源配置
        self.sources = SCRAPER_CONFIG['sources']

    def scrape_data(self):
        """爬取数据主流程"""
        try:
            # 1. 获取网页内容
            filename = self._fetch_web_content()

            # 2. 数据清洗
            cleaned_data = self._clean_data(filename)

            # 3. 保存到数据库
            self._save_to_database(cleaned_data, filename)

            return True
        except Exception as e:
            logging.error(f"爬取失败: {str(e)}")
            return False

    def import_csv_to_database(self, csv_file_path):
        """从CSV文件导入数据到数据库"""
        try:
            # 检查文件是否存在
            if not os.path.exists(csv_file_path):
                print(f"错误：文件 {csv_file_path} 不存在")
                return False
            
            # 检查文件扩展名
            if not csv_file_path.lower().endswith('.csv'):
                print(f"错误：文件 {csv_file_path} 不是CSV文件")
                return False
            
            print(f"开始导入CSV文件: {csv_file_path}")
            
            # 1. 数据清洗
            cleaned_data = self._clean_data(csv_file_path)
            
            # 2. 保存到数据库
            self._save_to_database(cleaned_data, csv_file_path)
            
            print(f"CSV文件 {csv_file_path} 导入成功")
            return True
            
        except Exception as e:
            logging.error(f"CSV导入失败: {str(e)}")
            print(f"导入失败: {str(e)}")
            return False

    def _fetch_web_content(self):
        """1. 获取网页内容"""
        # 从配置文件获取URL
        url = self.sources[0]['url']
        
        # 在 Edge 浏览器中模拟网页
        driver = webdriver.Edge()
        driver.get(url)

        WebDriverWait(driver, 10).until(
            EC.visibility_of_element_located((By.XPATH, "//tbody[@class='ranklist']"))
        )   # 等待网页加载数据

        # 每个月一个文件
        title = driver.find_elements(By.XPATH, "//span[@id='ranktitle']")
        filename = title[0].text + '.csv'

        with open(filename, 'w', newline='', encoding='utf-8') as f:
            csvwriter = csv.writer(f)
            csvwriter.writerow(['序号', '城市', '省份', '房价（元/㎡）', '环比'])

            # time.sleep(1)

            # 爬取数据、写入文件
            comment_list = driver.find_elements(By.XPATH, "//tbody[@class='ranklist']//tr")
            for item in comment_list:
                cells = item.find_elements(By.TAG_NAME, 'td')
                if len(cells) >= 5:
                    index = cells[0].text.strip()
                    city = cells[1].text.strip()
                    province = cells[2].text.strip()
                    price = cells[3].text.strip()
                    rate = cells[4].text.strip()
                    csvwriter.writerow([index, city, province, price, rate])

        driver.quit()
        f.close()
        return filename

    def _clean_data(self, filename):
        """2. 数据清洗"""
        cleaned_data = []
        with open(filename, 'r', encoding='utf-8') as f:
            reader = csv.reader(f)
            rows = list(reader)
            print(rows[:5])  # 打印前5行
            for row in rows[1:]:  # 跳过表头
                row = list(map(str.strip, row))
                price = row[3].replace(',', '')
                row[3] = int(price)

                rate = row[4].replace('%', '')
                # 9月份环比数据出现异常，将--替换为99，后续手动处理
                if rate == '--':
                    row[4] = 99
                else:
                    row[4] = round(float(rate), 2)
                cleaned_data.append(row)

        print(cleaned_data[:5])
        return cleaned_data

    def _save_to_database(self, cleaned_data, filename):
        """3. 保存到数据库"""
        # 省份名称映射字典 - 将简称映射为完整名称
        province_mapping = {
            "北京": "北京市",
            "天津": "天津市",
            "河北": "河北省",
            "山西": "山西省",
            "内蒙古": "内蒙古自治区",
            "辽宁": "辽宁省",
            "吉林": "吉林省",
            "黑龙江": "黑龙江省",
            "上海": "上海市",
            "江苏": "江苏省",
            "浙江": "浙江省",
            "安徽": "安徽省",
            "福建": "福建省",
            "江西": "江西省",
            "山东": "山东省",
            "河南": "河南省",
            "湖北": "湖北省",
            "湖南": "湖南省",
            "广东": "广东省",
            "广西": "广西壮族自治区",
            "海南": "海南省",
            "重庆": "重庆市",
            "四川": "四川省",
            "贵州": "贵州省",
            "云南": "云南省",
            "西藏": "西藏自治区",
            "陕西": "陕西省",
            "甘肃": "甘肃省",
            "青海": "青海省",
            "宁夏": "宁夏回族自治区",
            "新疆": "新疆维吾尔自治区"
        }

        def process_province_data(data=cleaned_data):
            """处理省份数据，确保省份名称完整"""
            processed_data = []
            for item in data:

                # 获取省份简称
                province_short = item[2]
                # 映射为完整名称
                province_full = province_mapping.get(province_short, province_short)

                # 创建新条目，保留所有原始数据
                new_item = item.copy()
                new_item[2] = province_full
                processed_data.append(new_item)
            return processed_data

        # 处理数据
        data=process_province_data()

        # 使用配置文件中的数据库连接参数
        conn = pymysql.connect(
            host=self.db_config['host'],
            port=self.db_config['port'],
            user=self.db_config['user'],
            password=self.db_config['password'],
            database=self.db_config['database'],
            charset='utf8mb4'
        )
        # 创建游标
        cursor = conn.cursor()

        # 自动设置时间
        match = re.search(r"(\d{4})年(\d{2})月", filename)
        year, month = match.groups()
        date_str = f"{year}-{month}-01"
        print(f"提取到的年份: {year}, 月份: {month}")

        for row in data:  # 跳过表头
            city = row[1]
            province = row[2]
            price = row[3]
            change = row[4]
            # 插入数据
            sql = """
            INSERT INTO dv_chinahouseprice (city, price, `change`, province, date)
            VALUES (%s, %s, %s, %s, %s)
            ON DUPLICATE KEY UPDATE price=VALUES(price), `change`=VALUES(`change`), province=VALUES(province)
            """
            cursor.execute(sql, (city, price, change, province, date_str))

        # 提交事务并关闭
        conn.commit()
        cursor.close()
        conn.close()


if __name__ == '__main__':
    scraper = DataScraper('config')
    
    # 检查命令行参数
    if len(sys.argv) > 1:
        # 如果提供了CSV文件路径，则导入CSV文件
        csv_file = sys.argv[1]
        print(f"导入CSV文件模式: {csv_file}")
        scraper.import_csv_to_database(csv_file)
    else:
        # 默认模式：爬取网页数据
        print("爬取网页数据模式")
        scraper.scrape_data()
