# 基于Web的网上期刊稿件管理系统

## 🌟 项目综述

本项目是一个全流程、模块化的基于 Web 的网上期刊稿件管理系统。它通过前后端分离的现代化架构，实现了从 **作者投稿**、**编辑初审** 到底层 **专家外审** 及 **终审反馈** 的学术全声明周期管理。

---

## 🏗️ 系统架构图

系统采用典型的三层架构（展示层、业务层、数据层），配合前后端分离模式：

```mermaid
graph TD
    subgraph "Frontend 层"
        A[Author Portal: user-vue]
        B[Admin Panel: admin-v3]
    end
    subgraph "Logic 层 (Spring Boot)"
        C[Controller: API 路由]
        D[Service: 业务逻辑]
        E[Shiro: 安全/角色权限]
    end
    subgraph "Data 层 (MySQL)"
        F[MyBatis Plus: 持久化]
    end

    A -- "REST API (Port 8081)" --> C
    B -- "REST API (Port 8085)" --> C
    C --> D
    D --> E
    D --> F
```

---

## 🛠️ 技术栈详情

### 后端 (Backend)

- **SpringBoot 2.2.2**: 核心应用框架。
- **MyBatis Plus 2.3/1.0.5**: 极简 CRUD 与高效分页。
- **MySQL 5.7+**: 核心数据存储。
- **Shiro 1.3.2**: 身份验证与基于角色的访问控制 (RBAC)。
- **FastJson 1.2.8**: 高性能 JSON 解析。
- **Hutool 4.0.12**: 全能型工具包（加密、日期处理等）。

### 前端 (Frontend)

- **门户端 (user-vue)**: Vue 2.6.14 + Element UI + Axios + Sass。
- **管理端 (admin-v3)**: Vue 3.4.15 + Vite 5.1 + Element Plus + Pinia + Pinia。

---

## 👥 功能模块与角色定义

| 角色                     | 核心功能                                                                              |
| :----------------------- | :------------------------------------------------------------------------------------ |
| **作者 (Author)**  | 注册登录、在线投稿（封面图+附件）、追踪审核进度、查看评审建议与得分、收藏与评论功能。 |
| **专家 (Expert)**  | 查看指派的任务、下载稿件附件、在线录入评审分数、撰写专家回复建议。                    |
| **编辑 (Editor)**  | 稿件初审过滤、指派专家（分配流）、发布系统公告（新闻中心）、轮播配置。                |
| **管理员 (Admin)** | 用户权限管理（CRUD 各类账号）、稿件类别配置、留言板/反馈管理、全局系统参数维护。      |

---

## ⚙️ 关键配置指南 (Configuration)

### 1. 后端配置 (`代码/backend/src/main/resources/application.yml`)

您需要在此处配置数据库连接及服务端口：

```yaml
server:
  port: 8080
  servlet:
    context-path: /springbootj9lvk  # 重要：API 前缀

spring:
  datasource:
    driverClassName: com.mysql.cj.jdbc.Driver
    url: jdbc:mysql://localhost:3306/journal_manuscript?useUnicode=true&characterEncoding=utf-8&serverTimezone=GMT%2B8
    username: root
    password: YOUR_PASSWORD  # 修改为您的 MySQL 密码
  servlet:
    multipart:
      max-file-size: 300MB # 支持大文件稿件上传
```

### 2. 前端代理配置 (Proxy)

前端通过 Proxy 解决跨域并访问后端 API。

- **门户端 (`user-vue/vue.config.js`)**:
  ```javascript
  devServer: {
    port: 8081,
    proxy: {
      '/springbootj9lvk': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
  ```
- **管理端 (`admin-v3/vite.config.js`)**:
  ```javascript
  server: {
    port: 8085,
    proxy: {
       '/springbootj9lvk': {
         target: 'http://localhost:8080',
         changeOrigin: true
       }
    }
  }
  ```

---

## 🚀 部署步骤 (Step-by-Step)

### 第一步：数据库初始化

1. 创建 MySQL 数据库 `journal_manuscript` (UTF-8mb4)。
2. 运行脚本：`代码/backend/db/journal_manuscript.sql`。

### 第二步：启动后端

1. 在 IDEA 中加载 `代码/backend`。
2. 检查 Maven 依赖下载完成后，运行 `SpringbootSchemaApplication.java`。

### 第三步：启动前端 (门户)

```bash
cd 代码/frontend/user
npm install
npm run serve
# 访问 http://localhost:8081
```

### 第四步：启动前端 (管理端)

```bash
cd 代码/frontend/admin
npm install
npm run dev
# 访问 http://localhost:8085 (或控制台输出的 Vite 端口)
```

---

## 🔐 演示账号

| 角色   | 账号      | 密码   |
| :----- | :-------- | :----- |
| 管理员 | abo       | abo    |
| 编辑   | 编辑账号1 | 123456 |
| 专家   | 22        | 22     |
| 作者   | 11        | 11     |

---

## 📂 核心文件目录

```text
.
├── 代码/
│   ├── backend/               # 后端工程 (Maven + SpringBoot)
│   │   ├── src/main/java      # Java 业务逻辑
│   │   └── src/resources/mapper # SQL 映射文件
│   └── frontend/
│       ├── user-vue/          # Vue 2 门户端 (含附件上传/详情交互)
│       └── admin-v3/          # Vue 3 管理端 (含分配指派/审核逻辑)
└── 论文/                      # 文档与设计说明
```

---

## 📌 注意事项

- **环境版本**: 建议 JDK 1.8, Node 16.x+, MySQL 5.7+。
- **文件路径**: 上传的附件物理存储在后端的 `static/` 目录下。
- **OpenSpec**: 系统业务遵循 `openspec/` 目录下的形式化规范，可运行 `openspec-cn validate <id>` 进行契约验证。
