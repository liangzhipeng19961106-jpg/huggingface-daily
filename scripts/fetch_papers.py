#!/usr/bin/env python3
"""
Hugging Face Papers Fetcher and Summarizer
每天自动获取 Hugging Face 的论文并使用 Claude API 进行总结
"""

import os
import json
import re
from datetime import datetime, timedelta
from typing import List, Dict
import requests
from bs4 import BeautifulSoup
import anthropic

# 配置
ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY", "")
PAPERS_JSON_PATH = os.path.join(os.path.dirname(__file__), "../public/papers.json")
HUGGINGFACE_BASE_URL = "https://huggingface.co"


def fetch_papers_from_huggingface(date_str: str) -> List[Dict]:
    """
    从 Hugging Face 获取指定日期的论文列表

    Args:
        date_str: 日期字符串，格式为 YYYY-MM-DD

    Returns:
        论文列表，每篇论文包含 title, url, paper_id
    """
    url = f"{HUGGINGFACE_BASE_URL}/papers/date/{date_str}"

    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()

        soup = BeautifulSoup(response.text, 'html.parser')
        papers = []

        # 查找所有论文标题
        h3_tags = soup.find_all('h3', class_='mb-1')

        for h3 in h3_tags:
            a_tag = h3.find('a', href=True)
            if a_tag:
                title = a_tag.get_text(strip=True)
                href = a_tag['href']

                # 提取论文 ID（格式：/papers/2601.18491）
                match = re.search(r'/papers/(\d+\.\d+)', href)
                if match:
                    paper_id = match.group(1)
                    papers.append({
                        'title': title,
                        'url': f"{HUGGINGFACE_BASE_URL}{href}",
                        'paper_id': paper_id,
                        'arxiv_url': f"https://arxiv.org/abs/{paper_id}"
                    })

        print(f"✓ 成功获取 {len(papers)} 篇论文 from {date_str}")
        return papers

    except Exception as e:
        print(f"✗ 获取论文失败: {e}")
        return []


def fetch_paper_abstract(paper_id: str) -> str:
    """
    从 arXiv 获取论文摘要

    Args:
        paper_id: 论文 ID，例如 2601.18491

    Returns:
        论文摘要文本
    """
    try:
        url = f"https://arxiv.org/abs/{paper_id}"
        response = requests.get(url, timeout=30)
        response.raise_for_status()

        soup = BeautifulSoup(response.text, 'html.parser')
        abstract_block = soup.find('blockquote', class_='abstract')

        if abstract_block:
            # 移除 "Abstract:" 标签
            abstract_text = abstract_block.get_text(strip=True)
            abstract_text = re.sub(r'^Abstract:?\s*', '', abstract_text)
            return abstract_text

        return ""

    except Exception as e:
        print(f"  ✗ 获取摘要失败 ({paper_id}): {e}")
        return ""


def summarize_paper_with_claude(title: str, abstract: str) -> tuple:
    """
    使用 Claude API 总结论文并分类

    Args:
        title: 论文标题
        abstract: 论文摘要

    Returns:
        (中文总结, 分类标签)
    """
    if not ANTHROPIC_API_KEY:
        print("  ⚠ 警告: 未设置 ANTHROPIC_API_KEY，跳过总结")
        return "未提供摘要", "其他"

    try:
        client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)

        prompt = f"""请完成以下两个任务：

任务1：用中文总结以下论文，包括：
1. 核心研究问题（1句话）
2. 主要方法/贡献（2-3句话）
3. 重要性/应用价值（1句话）

任务2：将论文分类到以下类别之一（只输出一个类别名称）：
- Agent（AI智能体、自主代理、多智能体系统）
- 视觉（计算机视觉、图像处理、视频理解）
- 多模态（跨模态学习、视觉-语言模型）
- NLP（自然语言处理、文本生成、语言模型）
- 强化学习（RL、决策系统）
- 模型架构（Transformer、网络结构优化）
- 训练方法（训练技术、优化算法、对齐方法）
- 评估与基准（测试方法、评估框架）
- 其他

标题: {title}

摘要: {abstract}

请按以下格式输出：
分类: [类别名称]
总结: [你的中文总结，150字以内]"""

        message = client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=600,
            messages=[
                {"role": "user", "content": prompt}
            ]
        )

        response_text = message.content[0].text.strip()

        # 解析分类和总结
        category = "其他"
        summary = response_text

        lines = response_text.split('\n')
        for i, line in enumerate(lines):
            if line.startswith('分类:') or line.startswith('分类：'):
                category = line.split(':', 1)[1].strip() if ':' in line else line.split('：', 1)[1].strip()
            elif line.startswith('总结:') or line.startswith('总结：'):
                summary = '\n'.join(lines[i:]).split(':', 1)[1].strip() if ':' in lines[i] else '\n'.join(lines[i:]).split('：', 1)[1].strip()
                break

        return summary, category

    except Exception as e:
        print(f"  ✗ Claude API 调用失败: {e}")
        return "总结生成失败", "其他"


def generate_daily_overview(papers: List[Dict]) -> str:
    """
    生成当日论文的总体概览

    Args:
        papers: 论文列表（包含分类信息）

    Returns:
        当日概览文本
    """
    if not ANTHROPIC_API_KEY:
        return "未设置 API Key，无法生成概览"

    try:
        client = anthropic.Anthropic(api_key=ANTHROPIC_API_KEY)

        # 按分类整理论文
        categories = {}
        for paper in papers:
            category = paper.get('category', '其他')
            if category not in categories:
                categories[category] = []
            categories[category].append(f"《{paper['title']}》")

        # 构建prompt
        category_summary = "\n".join([f"- {cat}: {len(papers)}篇 - {', '.join(papers[:3])}"
                                      for cat, papers in categories.items()])

        prompt = f"""今天Hugging Face共收录了{len(papers)}篇AI论文，分类如下：

{category_summary}

请用2-3句话概括今天的论文主题和趋势，突出重点领域。控制在100字以内。"""

        message = client.messages.create(
            model="claude-3-5-sonnet-20241022",
            max_tokens=300,
            messages=[
                {"role": "user", "content": prompt}
            ]
        )

        return message.content[0].text.strip()

    except Exception as e:
        print(f"  ✗ 生成概览失败: {e}")
        return "概览生成失败"


def process_papers(date_str: str) -> List[Dict]:
    """
    处理论文：获取摘要并生成总结

    Args:
        date_str: 日期字符串

    Returns:
        处理后的论文列表
    """
    papers = fetch_papers_from_huggingface(date_str)

    if not papers:
        return []

    processed_papers = []

    for i, paper in enumerate(papers, 1):
        print(f"  处理论文 {i}/{len(papers)}: {paper['title'][:50]}...")

        # 获取摘要
        abstract = fetch_paper_abstract(paper['paper_id'])

        # 使用 Claude 总结并分类
        if abstract:
            summary, category = summarize_paper_with_claude(paper['title'], abstract)
        else:
            summary = "无法获取摘要"
            category = "其他"

        processed_papers.append({
            **paper,
            'abstract': abstract,
            'summary': summary,
            'category': category,
            'processed_at': datetime.now().isoformat()
        })

    return processed_papers


def load_existing_data() -> Dict:
    """加载现有的论文数据"""
    if os.path.exists(PAPERS_JSON_PATH):
        try:
            with open(PAPERS_JSON_PATH, 'r', encoding='utf-8') as f:
                return json.load(f)
        except Exception as e:
            print(f"⚠ 加载现有数据失败: {e}")
            return {}
    return {}


def save_papers_data(data: Dict):
    """保存论文数据到 JSON 文件"""
    try:
        # 确保目录存在
        os.makedirs(os.path.dirname(PAPERS_JSON_PATH), exist_ok=True)

        with open(PAPERS_JSON_PATH, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

        print(f"✓ 数据已保存到: {PAPERS_JSON_PATH}")

    except Exception as e:
        print(f"✗ 保存数据失败: {e}")


def main():
    """主函数"""
    print("=" * 60)
    print("Hugging Face Papers Fetcher & Summarizer")
    print("=" * 60)

    # 获取今天的日期
    today = datetime.now().strftime("%Y-%m-%d")
    # today = "2026-01-28"  # 测试用

    print(f"\n📅 处理日期: {today}\n")

    # 加载现有数据
    all_data = load_existing_data()

    # 检查是否已经处理过今天的数据
    if today in all_data:
        print(f"⚠ {today} 的数据已存在，是否覆盖？(y/n)")
        choice = input().strip().lower()
        if choice != 'y':
            print("取消操作")
            return

    # 处理论文
    papers = process_papers(today)

    if papers:
        # 生成当日概览
        print("\n生成当日概览...")
        daily_overview = generate_daily_overview(papers)

        # 按分类统计
        categories_count = {}
        for paper in papers:
            cat = paper.get('category', '其他')
            categories_count[cat] = categories_count.get(cat, 0) + 1

        # 更新数据
        all_data[today] = {
            'date': today,
            'papers': papers,
            'total_count': len(papers),
            'daily_overview': daily_overview,
            'categories': categories_count,
            'updated_at': datetime.now().isoformat()
        }

        # 保存数据
        save_papers_data(all_data)

        print(f"\n✓ 完成！共处理 {len(papers)} 篇论文")
        print(f"✓ 分类统计: {categories_count}")
    else:
        print("\n✗ 未找到论文或处理失败")


if __name__ == "__main__":
    main()
