import { DefaultUploadFileMimeType, uploadWhiteList } from '@midwayjs/upload';
import { tmpdir, homedir } from 'node:os';
import { join } from 'node:path';
export default {
  // use for cookie sign key, should change to your own and keep security
  keys: '1681179064355_5949',
  koa: {
    port: 8443,
    // globalPrefix: '/api',
  },
  validate: {
    errorStatus: 422,
  },
  validation: {
    validators: {},
  },
  cors: {
    credentials: false,
    origin: '*',
    allowMethods: 'GET,HEAD,PUT,POST,DELETE,PATCH,OPTIONS',
  },
  jwt: {
    // secret: readFileSync('/Users/lixu/dev/wflixu.cn_nginx/wflixu.cn.key'), // fs.readFileSync('xxxxx.key')
    secret: 'xxxxxxxxxxxxxx', // fs.readFileSync('xxxxx.key')
    expiresIn: '2d',
  },
  passport: {
    session: false,
  },
  jwtPassport: {
    // 只放行「确实需要匿名访问」的地址。
    // 注意这里是前缀匹配（ctx.path.startsWith），写 '/user' 会连带放行
    // /user/:id、POST /user、DELETE /user/:id 整套 CRUD —— 之前就是这么漏的。
    ignore: [
      '/passport/login',
      '/release/', // App 更新检查
      '/chunk/show', // 图片内联展示
      '/chunk/imgs', // 壁纸列表
      '/ping',
      '/wallpaper',
      '/ip',
      '/ai/',
      // 以下路径已收紧为「需登录」，故移出白名单：
      //   /passport/sign  注册（连同下面那条，关闭匿名注册）
      //   /passport/sms   短信验证码（当前实现会把验证码直接返回给调用方）
      //   /user/**        用户增删改查
      //   /chunk/down     文件下载
    ],
  },
  tencentCloudSms: {
    secretId: process.env.secretId,
    secretKey: process.env.secretKey,
    region: 'ap-beijing',
    SmsSdkAppId: '1400812827',
    TemplateId: '1774293',
    SignName: '行途于心的小站',
  },
  typeorm: {
    dataSource: {
      default: {
        type: 'postgres',
        host: '127.0.0.1',
        port: 5436,
        username: 'postgres',
        password: '123',
        database: 'today',
        synchronize: false, // 如果第一次使用，不存在表，有同步的需求可以写 true，注意会丢数据
        logging: true,
        entities: ['**/entity/*{.ts,.js}'],
      },
    },
  },
  upload: {
    // mode: UploadMode, 默认为file，即上传到服务器临时目录，可以配置为 stream
    mode: 'file',
    // fileSize: string, 最大上传文件大小，默认为 10mb
    fileSize: '10mb',
    // whitelist: string[]，文件扩展名白名单
    whitelist: [...uploadWhiteList, '.json'],
    // eslint-disable-next-line prettier/prettier
    mimeTypeWhiteList: null,
    // tmpdir: string，上传的文件临时存储路径
    tmpdir: join(tmpdir(), 'midway-upload-files'),
    // cleanTimeout: number，上传的文件在临时目录中多久之后自动删除，默认为 5 分钟
    cleanTimeout: 5 * 60 * 60 * 1000,
    // base64: boolean，设置原始body是否是base64格式，默认为false，一般用于腾讯云的兼容
    base64: false,
    // 仅在匹配路径到 /api/upload 的时候去解析 body 中的文件信息
    match: /\/chunk\/upload/,
  },
  resultFormat: {
    ignore: ['/chunk/show', '/chunk/down', '/release/update', '/wallpaper', '/ai/'],
  },
  // 当个ip 最大访问现在
  ipBan: {
    maxTimes: 10000,
  },
  // AI 接口单 IP 单日请求限制
  aiRateLimit: {
    maxDailyRequests: 10000,
  },
  aiProxy: {
    deepseek: {
      apiBase: process.env.DEEPSEEK_API_BASE || 'https://api.deepseek.com/v1',
      models: [
        { id: 'deepseek-chat', owned_by: 'deepseek' },
        { id: 'deepseek-reasoner', owned_by: 'deepseek' },
      ],
    },
    aliyun: {
      apiBase: process.env.ALIYUN_API_BASE || 'https://coding.dashscope.aliyuncs.com/v1',
      models: [
        // 千问
        { id: 'qwen3.5-plus', owned_by: 'aliyun' },
        { id: 'qwen3-max-2026-01-23', owned_by: 'aliyun' },
        { id: 'qwen3-coder-next', owned_by: 'aliyun' },
        { id: 'qwen3-coder-plus', owned_by: 'aliyun' },
        // 智谱
        { id: 'glm-5', owned_by: 'zhipu' },
        { id: 'glm-4.7', owned_by: 'zhipu' },
        // Kimi
        { id: 'kimi-k2.5', owned_by: 'kimi' },
        // MiniMax
        { id: 'MiniMax-M2.5', owned_by: 'minimax' },
      ],
    },
    // Easy to add more platforms:
    // moonshot: {
    //   apiBase: 'https://api.moonshot.cn/v1',
    //   models: [{ id: 'moonshot-v1-8k', owned_by: 'moonshot' }],
    // },
  },
};
