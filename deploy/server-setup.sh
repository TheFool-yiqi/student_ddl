#!/usr/bin/env bash
# 在腾讯云 CVM / 轻量服务器（Ubuntu/Debian）上执行一次
set -euo pipefail

APP_DIR="/var/www/student-ddl"
NGINX_AVAILABLE="/etc/nginx/sites-available/student-ddl"
NGINX_ENABLED="/etc/nginx/sites-enabled/student-ddl"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "==> 安装 Nginx"
if command -v apt-get >/dev/null 2>&1; then
  sudo apt-get update -y
  sudo apt-get install -y nginx
elif command -v yum >/dev/null 2>&1; then
  sudo yum install -y nginx
  sudo systemctl enable nginx
else
  echo "请手动安装 Nginx 后重试"
  exit 1
fi

echo "==> 创建站点目录"
sudo mkdir -p "$APP_DIR"
sudo chown -R "$USER":"$USER" "$APP_DIR"

echo "==> 配置 Nginx"
sudo cp "$SCRIPT_DIR/nginx.student-ddl.conf" "$NGINX_AVAILABLE"
sudo ln -sf "$NGINX_AVAILABLE" "$NGINX_ENABLED"

# 移除默认站点（若存在）
sudo rm -f /etc/nginx/sites-enabled/default 2>/dev/null || true

sudo nginx -t
sudo systemctl enable nginx
sudo systemctl reload nginx

echo "==> 完成。请将本地 dist/ 上传到 $APP_DIR"
echo "    示例: scp -r dist/* user@你的服务器IP:$APP_DIR/"
