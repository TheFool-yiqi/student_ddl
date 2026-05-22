# 本地构建并上传到腾讯云服务器
# 用法:
#   $env:DEPLOY_HOST = "root@123.45.67.89"
#   $env:DEPLOY_PATH = "/var/www/student-ddl"   # 可选，默认此路径
#   .\deploy\publish.ps1

param(
    [string]$DeployHost = $env:DEPLOY_HOST,
    [string]$RemotePath = $(if ($env:DEPLOY_PATH) { $env:DEPLOY_PATH } else { "/var/www/student-ddl" })
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $Root

if (-not $DeployHost) {
    Write-Host "请设置服务器 SSH 地址，例如:" -ForegroundColor Yellow
    Write-Host '  $env:DEPLOY_HOST = "ubuntu@你的公网IP"' -ForegroundColor Cyan
    Write-Host "  .\deploy\publish.ps1" -ForegroundColor Cyan
    exit 1
}

Write-Host "==> 构建生产包" -ForegroundColor Green
npm run build

if (-not (Test-Path "dist\index.html")) {
    throw "构建失败: dist\index.html 不存在"
}

Write-Host "==> 上传到 $DeployHost`:$RemotePath" -ForegroundColor Green
# 确保远程目录存在
ssh $DeployHost "sudo mkdir -p $RemotePath && sudo chown -R `$(whoami):`$(whoami) $RemotePath"

scp -r dist/* "${DeployHost}:${RemotePath}/"

Write-Host "==> 发布完成。浏览器访问: http://$(($DeployHost -split '@')[-1])/" -ForegroundColor Green
Write-Host "若已绑定域名并配置 HTTPS，请使用 https://你的域名/" -ForegroundColor Gray
