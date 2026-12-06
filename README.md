# Today-server

基于 Midway.js 4.x 的多用途后端服务，提供用户认证、文件管理、AI 代理、记账、活动管理等功能。

## 技术栈

| 名称          | 版本    |
| ------------- | ------- |
| Midway.js     | 4.0.x   |
| TypeScript    | 5.9.x   |
| Node.js       | 20.x+   |
| PostgreSQL    | 14.x    |
| TypeORM       | 0.3.x   |
| Koa           | 2.x     |

## 快速开始

```bash
pnpm install
pnpm run dev
# open http://localhost:8443/
```

## 开发

```bash
pnpm run dev          # 启动开发服务器 (端口 8443)
pnpm run build        # 构建生产版本
pnpm start            # 启动生产服务器
pnpm run lint         # 检查代码风格
pnpm run lint:fix     # 自动修复代码风格
pnpm test             # 运行测试
pnpm run test:watch   # 监听模式运行测试
pnpm run test:coverage # 运行测试并生成覆盖率报告
```

## 部署 (PM2)

```bash
pm2 start ./bootstrap.js --name today_server
pm2 list        # 列出服务
pm2 stop        # 停止服务
pm2 restart     # 重启服务
pm2 delete      # 删除服务
pm2 logs        # 查看日志
```

## 文档

- [API 接口文档](docs/api.md)

## 环境变量

在 `.env` 文件中配置：

- `secretId` - 腾讯云短信
- `secretKey` - 腾讯云短信
- `DEEPSEEK_API_BASE` - DeepSeek API 地址（可选）
- `ALIYUN_API_BASE` - 阿里云 API 地址（可选）

## License

[MIT](./LICENSE)
