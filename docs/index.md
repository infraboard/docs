---
pageType: home

hero:
  name: mcube
  text: 渐进式微服务开发框架
  actions:
    - theme: brand
      text: 介绍
      link: /guide/framework/framework
    - theme: alt
      text: 快速开始
      link: /guide/framework/quickstart
  image:
    src: 
      dark: /mcube-light-logo.png
      light: /mcube-dark-logo.png
    alt: Logo
features:
  - title: 配置即用
    details: 通过配置文件或环境变量接入日志、指标、链路追踪、健康检查、API 文档等能力。
    link: /guide/config/server
  - title: 组件集成
    details: 封装 MySQL、MongoDB、Redis、Kafka、NATS、RabbitMQ 等常用组件，统一初始化与关闭。
    link: /guide/component/index
  - title: 多种协议
    details: 支持 HTTP、gRPC 和 JSON-RPC，按项目需要选择协议的接入方式。
    link: /guide/api/summary
  - title: IoC 容器
    details: 用统一的方式管理对象、配置和依赖关系，负责对象注册与依赖注入。
    link: /guide/framework/ioc
  - title: 可观测性
    details: 内置日志、Metric、Trace 和健康检查，可以按需开启。
    link: /guide/config/metric
  - title: 渐进式拆分
    details: 按业务模块组织代码，需要时把模块从单体拆成独立服务。
    link: /guide/arch
  - title: AI 开发规范
    details: 提供 mcube-app-dev skill，把设计流程、工程约定和 review 门禁交给 AI 助手执行。
    link: /guide/ai
  - title: 项目案例
    details: ShipDeck：基于 mcube 构建的开源软件交付平台，覆盖构建、发布、权限和 AI 协作。
    link: /guide/cases/shipdeck
---
