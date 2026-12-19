#!/bin/bash
set -e
echo "======================================================================"
echo "  2026-12-19 今日双官网推送 + 《具境智能2.0》& 三大开源沙盒一键发布器"
echo "======================================================================"

git -C "/Users/David1/Taohuayuan-world" config user.name "David"
git -C "/Users/David1/Taohuayuan-world" config user.email "david.xiang@qianjia.com"
git -C "/Users/David1/ROBOTZERO" config user.name "David"
git -C "/Users/David1/ROBOTZERO" config user.email "david.xiang@qianjia.com"

echo "[1/3] 正在推送桃花源世界模型官网 (SpaceSQ/Taohuayuan-Origin-Protocol)..."
git -C "/Users/David1/Taohuayuan-world" push origin main || echo "提示: Taohuayuan-world 推送请检查网络或凭证"

echo "[2/3] 正在推送机器人零号官网 (SpaceSQ/ROBOTZERO -> www.robot0.com)..."
git -C "/Users/David1/ROBOTZERO" push origin main || echo "提示: ROBOTZERO 推送请检查网络或凭证"

LAUNCHPAD_DEC19="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/publish_launchpad_dec19.html"
WECHAT_DEC19="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/wechat_robot0_dec19_emsitu2_sandboxes.html"

echo "[3/3] 正在 Safari 与 Firefox 中打开 12.19 今日新闻总控台及高清配图目录..."
open -a "Safari" "$LAUNCHPAD_DEC19"
open -a "Safari" "$WECHAT_DEC19"
open -a "Firefox" "$LAUNCHPAD_DEC19"
open "/Users/David1/Taohuayuan-world/public/S2-JEPA"

echo "✅ 双官网推送与 2026-12-19 今日全渠道新闻包已全部就绪！"
