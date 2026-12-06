# API 接口文档

## 用户认证 (`/passport`)

| 方法   | 路径            | 说明         |
| ------ | --------------- | ------------ |
| POST   | /passport/login | 用户名密码登录 |
| POST   | /passport/sign  | 手机号注册    |
| POST   | /passport/sms   | 发送短信验证码 |

## 用户管理 (`/user`)

| 方法   | 路径      | 说明     |
| ------ | --------- | -------- |
| POST   | /user     | 创建用户 |
| GET    | /user     | 用户列表 |
| GET    | /user/:id | 获取用户 |
| PUT    | /user/:id | 更新用户 |
| DELETE | /user/:id | 删除用户 |

## 文件管理 (`/chunk`)

| 方法   | 路径              | 说明           |
| ------ | ----------------- | -------------- |
| POST   | /chunk/upload     | 上传单个文件   |
| POST   | /chunk/upload/all | 批量上传文件   |
| GET    | /chunk/show       | 查看文件       |
| GET    | /chunk/down       | 下载文件       |
| GET    | /chunk/list       | 文件列表       |
| DELETE | /chunk/:id        | 删除文件       |

## 记账 (`/expend`)

| 方法   | 路径           | 说明       |
| ------ | -------------- | ---------- |
| POST   | /expend        | 添加支出   |
| GET    | /expend        | 支出列表   |
| DELETE | /expend/:id    | 删除支出   |
| POST   | /expend/gas    | 记录加油   |
| GET    | /expend/gas    | 加油记录   |

## 活动管理 (`/qdz`)

| 方法   | 路径               | 说明         |
| ------ | ------------------ | ------------ |
| POST   | /qdz/post          | 创建活动     |
| POST   | /qdz/post/:id      | 更新活动     |
| DELETE | /qdz/post/:id      | 删除活动     |
| GET    | /qdz/post/list     | 活动列表     |
| POST   | /qdz/parti         | 添加参与者   |
| GET    | /qdz/parti/:id     | 参与者列表   |
| DELETE | /qdz/parti/:id     | 删除参与者   |
| POST   | /qdz/location      | 添加地点     |
| GET    | /qdz/location/list | 地点列表     |

## 应用发布 (`/release`)

| 方法   | 路径              | 说明         |
| ------ | ----------------- | ------------ |
| POST   | /release/add      | 添加发布     |
| DELETE | /release/:id      | 删除发布     |
| POST   | /release/page     | 分页查询发布 |
| GET    | /release/update/:id | 获取更新信息 |

## 数据库管理 (`/pg`)

| 方法   | 路径       | 说明         |
| ------ | ---------- | ------------ |
| POST   | /pg/connect | 连接数据库   |
| POST   | /pg/db      | 创建数据库   |
| DELETE | /pg/db      | 删除数据库   |
| GET    | /pg/db      | 获取数据库信息|

## AI 代理 (`/ai`)

统一的 OpenAI 兼容 AI 代理接口，支持 DeepSeek 和阿里云（含千问、智谱、Kimi、MiniMax）。

### 获取模型列表

```bash
GET /ai/:platform/v1/models
```

支持平台：`deepseek`、`aliyun`

```bash
# DeepSeek
curl http://localhost:8443/ai/deepseek/v1/models

# 阿里云（千问/智谱/Kimi/MiniMax）
curl http://localhost:8443/ai/aliyun/v1/models
```

### 聊天补全

```bash
POST /ai/:platform/v1/chat/completions
```

```bash
curl -X POST http://localhost:8443/ai/deepseek/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role": "user", "content": "你好"}]
  }'
```

## 其他

| 方法 | 路径                  | 说明           |
| ---- | --------------------- | -------------- |
| GET  | /ping                 | 健康检查       |
| GET  | /ip                   | 获取客户端 IP  |
| GET  | /wallpaper            | 每日 Bing 壁纸 |
