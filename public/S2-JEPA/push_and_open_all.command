#!/bin/bash
set -e
echo "======================================================================"
echo "  2026-12-20 双官网推送 + 《智慧空间智能杠杆理论 SILT》全渠道首发器"
echo "======================================================================"

git -C "/Users/David1/Taohuayuan-world" config user.name "David"
git -C "/Users/David1/Taohuayuan-world" config user.email "david.xiang@qianjia.com"
git -C "/Users/David1/ROBOTZERO" config user.name "David"
git -C "/Users/David1/ROBOTZERO" config user.email "david.xiang@qianjia.com"

echo "[1/3] 正在推送桃花源世界模型官网 (SpaceSQ/Taohuayuan-Origin-Protocol)..."
git -C "/Users/David1/Taohuayuan-world" push origin main

echo "[2/3] 正在推送机器人零号官网 (SpaceSQ/ROBOTZERO -> www.robot0.com)..."
git -C "/Users/David1/ROBOTZERO" push origin main

LAUNCHPAD_DEC20="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/publish_launchpad_dec20.html"
WECHAT_DEC20="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/wechat_robot0_dec20_silt_feature.html"

echo "[3/3] 正在打开 2026-12-20 首发媒体特稿总控台与公众号富文本页..."
open -a "Safari" "$LAUNCHPAD_DEC20"
open -a "Safari" "$WECHAT_DEC20"
open "/Users/David1/Taohuayuan-world/public/S2-JEPA"

echo "✅ 双官网推送与 2026-12-20 SILT 首发媒体特稿已全部就绪！"
