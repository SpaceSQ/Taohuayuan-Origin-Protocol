#!/bin/bash
set -e
echo "======================================================================"
echo "  2026-12-24 双官网推送 + S2-Arena-9.6m³ (1,089次真机推理总榜与开源沙盒) 首发器"
echo "======================================================================"

git -C "/Users/David1/Taohuayuan-world" config user.name "David"
git -C "/Users/David1/Taohuayuan-world" config user.email "david.xiang@qianjia.com"
git -C "/Users/David1/ROBOTZERO" config user.name "David"
git -C "/Users/David1/ROBOTZERO" config user.email "david.xiang@qianjia.com"

echo "[1/3] 正在推送桃花源世界模型官网 (SpaceSQ/Taohuayuan-Origin-Protocol)..."
git -C "/Users/David1/Taohuayuan-world" push origin main

echo "[2/3] 正在推送机器人零号官网 (SpaceSQ/ROBOTZERO -> www.robot0.com)..."
git -C "/Users/David1/ROBOTZERO" push origin main

LAUNCHPAD_DEC24="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/publish_launchpad_dec24_s2_arena_1089.html"
echo "[3/3] 正在打开 2026-12-24 多媒体全渠道发布总控台..."
open -a "Safari" "$LAUNCHPAD_DEC24"
open "/Users/David1/Taohuayuan-world/public/S2-JEPA"

echo "✅ 双官网推送与 S2-Arena-9.6m³ 1,089次真机安全总榜多媒体总控台已就绪！"
