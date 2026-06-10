# EagleMQ 分布式消息队列教程

## 📚 项目简介

这是一个从零开始学习分布式消息队列的交互式HTML教程,基于EagleMQ项目源码编写。通过理论学习、代码实践和源码分析,帮助你深入理解消息队列的核心原理。

## 🎯 学习目标

完成本教程后,你将能够:

- ✅ 理解消息队列的核心概念和应用场景
- ✅ 掌握CommitLog、ConsumeQueue等存储机制
- ✅ 理解分布式架构中的服务发现和主从复制
- ✅ 能够独立实现一个简化版消息队列
- ✅ 具备阅读和分析开源MQ源码的能力

## 🚀 快速开始

### 方式一: 直接在浏览器打开

1. 找到 `index.html` 文件
2. 双击或用浏览器打开
3. 开始学习!

```bash
# macOS
open index.html

# Linux
xdg-open index.html

# Windows
start index.html
```

### 方式二: 使用本地服务器(推荐)

为了获得更好的体验(特别是代码加载功能),建议使用本地服务器:

```bash
# 使用Python
cd eaglemq-tutorial
python3 -m http.server 8080

# 或使用Node.js
npx http-server -p 8080
```

然后在浏览器访问: `http://localhost:8080`

## 📖 教程结构

```
eaglemq-tutorial/
├── index.html              # 主入口文件
├── README.md               # 使用说明
├── css/
│   ├── style.css          # 主样式
│   └── responsive.css     # 响应式样式
├── js/
│   ├── main.js            # 主逻辑
│   ├── navigation.js      # 导航控制
│   ├── search.js          # 搜索功能
│   └── theme.js           # 主题切换
├── content/
│   ├── chapter01.html     # 第1章: 什么是消息队列 ✅
│   ├── chapter02.html     # 第2章: 核心架构 ✅
│   ├── chapter03.html     # 第3章: 消息存储设计 (待完成)
│   ├── chapter04.html     # 第4章: 文件IO优化 (待完成)
│   ├── chapter05.html     # 第5章: 消息生产流程 (待完成)
│   ├── chapter06.html     # 第6章: 消息消费流程 (待完成)
│   ├── chapter07.html     # 第7章: NameServer服务发现 (待完成)
│   ├── chapter08.html     # 第8章: Broker集群与复制 (待完成)
│   ├── chapter09.html     # 第9章: 重平衡机制 (待完成)
│   ├── chapter10.html     # 第10章: 延迟消息与时间轮 (待完成)
│   ├── chapter11.html     # 第11章: 消息协议与编解码 (待完成)
│   └── chapter12.html     # 第12章: 事务消息实现 (待完成)
└── assets/
    ├── images/            # 架构图、流程图
    └── diagrams/          # SVG图表
```

## 📚 章节概览

### 第一部分: 入门篇

- **第1章: 什么是消息队列** ✅
  - 为什么需要消息队列(解耦、异步、削峰)
  - 核心概念: Producer、Consumer、Broker、Topic、Queue
  - 常见MQ对比(RabbitMQ、Kafka、RocketMQ)
  - EagleMQ的设计理念

- **第2章: 消息队列的核心架构** ✅
  - EagleMQ整体架构图
  - NameServer的服务注册与发现
  - Broker的启动流程和核心组件
  - Client SDK使用方法
  - 消息流转全过程

### 第二部分: 进阶篇 (待完成)

- **第3章: 消息存储设计**
  - CommitLog顺序写的设计思想
  - ConsumeQueue索引机制
  - MMap内存映射文件的优势
  - 消息索引和快速定位

- **第4章: 文件IO与性能优化**
  - 传统文件IO vs MMap
  - 零拷贝技术
  - 顺序读写 vs 随机读写
  - PageCache的作用

### 第三部分: 实战篇 (待完成)

- **第5章: 消息生产流程**
  - Producer SDK设计模式
  - 同步发送 vs 异步发送
  - 消息路由策略
  - 事务消息实现

- **第6章: 消息消费流程**
  - Pull模式 vs Push模式
  - 批量消费设计
  - ACK确认机制
  - 重试队列和死信队列

### 第四部分: 高级篇 (待完成)

- **第7章: NameServer服务发现**
  - 服务注册与发现机制
  - 心跳检测与健康检查
  - 路由表管理
  - NameServer集群高可用

- **第8章: Broker集群与复制**
  - 主从复制架构
  - 链式复制设计
  - 数据同步机制
  - 故障转移策略

- **第9章: 重平衡机制**
  - 什么是重平衡
  - Consumer Group概念
  - 队列分配策略
  - Kafka vs RocketMQ对比

### 第五部分: 专家篇 (待完成)

- **第10章: 延迟消息与时间轮**
  - 延迟消息应用场景
  - 时间轮算法原理
  - 定时任务调度

- **第11章: 消息协议与编解码**
  - TCP通信协议设计
  - 消息序列化/反序列化
  - 自定义协议头

- **第12章: 事务消息实现**
  - 本地事务与消息事务
  - 两阶段提交
  - 事务回查机制

## ✨ 功能特性

- 🎨 **美观的界面**: 支持亮色/暗色主题切换
- 📱 **响应式设计**: 完美适配桌面和移动端
- 🔍 **全文搜索**: 快速查找知识点
- 📋 **代码复制**: 一键复制代码片段
- 🎯 **代码高亮**: Java语法高亮显示
- 📊 **可视化图表**: SVG绘制的架构图和流程图
- 💾 **进度保存**: 自动记录学习进度
- 🔗 **源码跳转**: 点击链接查看完整源码

## 🛠️ 技术栈

- HTML5 + CSS3
- Vanilla JavaScript (无框架依赖)
- Prism.js (代码高亮)
- SVG (矢量图表)

## 📝 学习建议

1. **循序渐进**: 按照章节顺序学习,不要跳跃
2. **动手实践**: 每个章节都有练习,务必完成
3. **阅读源码**: 结合EagleMQ项目源码深入理解
4. **做笔记**: 记录关键知识点和自己的思考
5. **反复复习**: 重要概念需要多次回顾

## 🤝 贡献指南

欢迎提出改进建议或贡献内容!

## 📄 许可证

本教程仅供学习使用。

## 🔗 相关链接

- [EagleMQ项目源码](../eaglemq/)
- [PDF文档](../PDF文档/eaglemq-document/)

---

**祝你学习愉快! 🎉**
