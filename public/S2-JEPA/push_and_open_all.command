#!/bin/bash
set -e
echo "======================================================================"
echo "  2026-12-22 双官网推送 + SILT v2.0 行星安全路由器 & 全球 RFC 首发器"
echo "======================================================================"

git -C "/Users/David1/Taohuayuan-world" config user.name "David"
git -C "/Users/David1/Taohuayuan-world" config user.email "david.xiang@qianjia.com"
git -C "/Users/David1/ROBOTZERO" config user.name "David"
git -C "/Users/David1/ROBOTZERO" config user.email "david.xiang@qianjia.com"

echo "[1/3] 正在推送桃花源世界模型官网 (SpaceSQ/Taohuayuan-Origin-Protocol)..."
git -C "/Users/David1/Taohuayuan-world" push origin main

echo "[2/3] 正在推送机器人零号官网 (SpaceSQ/ROBOTZERO -> www.robot0.com)..."
git -C "/Users/David1/ROBOTZERO" push origin main

LAUNCHPAD_DEC22="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/publish_launchpad_dec22_rfc.html"
echo "[3/3] 正在打开 2026-12-22 全球公开倡议书 (RFC-S2-PSR-2026) 发布总控台..."
open -a "Safari" "$LAUNCHPAD_DEC22"
open "/Users/David1/Taohuayuan-world/public/S2-JEPA"

echo "✅ 双官网推送与 RFC-S2-PSR-2026 全球倡议总控台已就绪！"
