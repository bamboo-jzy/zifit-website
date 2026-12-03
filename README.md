# 自在健身 · 官网

一个自包含的静态单页站点：中文、青绿玻璃风格，**带深色与浅色两套主题**，
不依赖任何 CDN、外部字体或构建工具。把整个目录原样上传到任意静态托管即可访问。

页面默认跟随系统配色，右上角的太阳 / 月亮按钮可手动切换；手动选择会写入
`localStorage`（键 `zifit-theme`），下次访问沿用。

## 目录

本目录本身就是一个独立仓库，仓库根目录即站点根目录。

```
.
├── index.html              # 页面
├── assets/
│   ├── styles.css          # 全部样式（双主题 token + 纯 CSS 的手机界面示意）
│   ├── app.js              # 主题切换、入场动画、导航状态、复制校验值
│   └── icon.svg            # 图标 / favicon
├── download/
│   ├── ZiFit-1.0.apk       # 当前发布的安装包
│   └── ZiFit-1.0.apk.sha256
├── LICENSE.txt             # 与主项目 LICENSE 同步的许可全文
└── README.md
```

## 本地预览

在仓库根目录执行：

```bash
python -m http.server 8080
# 打开 http://localhost:8080
```

直接双击 `index.html` 也能看，但用本地服务器更接近线上行为。

## 部署

站点是纯静态文件，任选一种：

1. **直接上传目录**：Netlify / Vercel / Cloudflare Pages / 对象存储 / 自己的服务器，
   把仓库根目录的全部文件传上去即可，入口是 `index.html`。
2. **GitHub Pages**：仓库设置 → Pages → Source 选 `Deploy from a branch`，
   分支选 `main`、目录选 `/ (root)`，保存后等待首次构建。

### 关于下载链接

页面里的下载按钮指向站内相对路径 `download/ZiFit-1.0.apk`，APK 随仓库一起提交，
所以 GitHub Pages / 静态托管可以直接下载。每次发版替换该文件，历史里会保留旧版本
（单个约 10.6 MB）；若以后不想让二进制进 Git 历史，可改用 GitHub Releases 托管 APK，
并把 `index.html` 的两处下载链接改成 Release 地址。

## 发版时更新站点

1. 构建签名包：

   ```bash
   ./gradlew assembleRelease
   ```

2. 覆盖站点仓库里的 APK，并重新生成校验文件（路径按实际目录调整）：

   ```bash
   cp app/build/outputs/apk/release/app-release.apk <官网仓库>/download/ZiFit-<版本>.apk
   sha256sum <官网仓库>/download/ZiFit-<版本>.apk > <官网仓库>/download/ZiFit-<版本>.apk.sha256
   ```

3. 同步 `index.html` 里的以下信息：
   - **两处下载链接**（Hero 与下载区）的文件名；
   - Hero 下方与下载区的**大小**；
   - 下载区的**版本号**；
   - `<code id="sha256">` 与复制按钮 `data-copy` 里的 **SHA-256**；
   - 若许可正文有改动，同步 `LICENSE.txt`。

> 修改主题 token 时只改 `assets/styles.css` 的 `:root`（深色）与两个浅色块
> （`@media (prefers-color-scheme: light)` 和 `:root[data-theme="light"]`），
> 两处浅色值必须一致。

> 站点里的手机界面全部是 CSS 绘制的示意，不是真实截图，也不包含任何个人数据。
