# 部署到腾讯云服务器

本项目是纯前端静态站（Vite 构建 `dist/`），适合 **云服务器 CVM** 或 **轻量应用服务器**，用 **Nginx** 托管。

## 一、腾讯云控制台准备

1. 购买 **轻量应用服务器** 或 **CVM**（推荐 Ubuntu 22.04 / Debian 12）。
2. **防火墙 / 安全组** 放行：
   - `22`（SSH）
   - `80`（HTTP）
   - `443`（HTTPS，可选）
3. 记录 **公网 IP**；有域名则在腾讯云 DNS 添加 **A 记录** 指向该 IP。

## 二、服务器首次初始化（SSH 登录后执行一次）

将本仓库 `deploy/` 目录上传到服务器，或在服务器上 `git clone` 后：

```bash
cd /path/to/student_ddl
chmod +x deploy/server-setup.sh
./deploy/server-setup.sh
```

脚本会：安装 Nginx、创建 `/var/www/student-ddl`、写入站点配置。

## 三、本地构建并发布（Windows）

在项目根目录 PowerShell：

```powershell
# 改成你的 SSH 用户与公网 IP
$env:DEPLOY_HOST = "root@你的公网IP"
# 若用 ubuntu 用户: $env:DEPLOY_HOST = "ubuntu@你的公网IP"

.\deploy\publish.ps1
```

脚本会执行 `npm run build`，并用 `scp` 将 `dist/*` 上传到服务器。

## 四、本地发布（macOS / Linux）

```bash
export DEPLOY_HOST=ubuntu@你的公网IP
npm run build
ssh $DEPLOY_HOST "mkdir -p /var/www/student-ddl"
scp -r dist/* $DEPLOY_HOST:/var/www/student-ddl/
```

## 五、验证

浏览器打开：`http://你的公网IP/`

应看到「学生 DDL 助手」四页导航；刷新子路径不应 404（Nginx 已配置 SPA 回退）。

## 六、HTTPS（推荐）

**方式 A：腾讯云免费证书**

1. 控制台 → SSL 证书 → 申请免费证书 → 绑定域名。
2. 在服务器安装证书路径，或改用 **腾讯云负载均衡 CLB** 终结 HTTPS。

**方式 B：Let's Encrypt（服务器上有域名时）**

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d 你的域名.com
```

## 七、更新版本

每次改代码后，在本地重新执行：

```powershell
.\deploy\publish.ps1
```

无需重启 Nginx（静态文件覆盖即可）。若改了 `nginx.student-ddl.conf`，在服务器执行 `sudo nginx -t && sudo systemctl reload nginx`。

## 八、常见问题

| 现象 | 处理 |
|------|------|
| 无法访问 80 端口 | 检查腾讯云安全组、系统 `ufw` |
| 刷新页面 404 | 确认 Nginx 含 `try_files ... /index.html` |
| scp 权限 denied | `sudo chown -R $USER /var/www/student-ddl` |
| 仅 IP 无域名 | `server_name _` 已支持；直接用 IP 访问 |

## 九、备选：对象存储 COS 静态网站

若不需要自己的服务器，可将 `dist/` 上传到 **COS 桶** 并开启「静态网站托管」，配合 CDN。适合纯展示、无 SSH 运维场景。需要时可再单独做 COS 上传脚本。
