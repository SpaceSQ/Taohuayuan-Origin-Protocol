#!/bin/bash
set -e
echo "=========================================================="
echo "  S2-JEPA 双官网 GitHub 推送 + Safari(CSDN) / Firefox(Medium) 启动器"
echo "=========================================================="

echo "[1/3] 正在推送桃花源世界模型官网 (SpaceSQ/Taohuayuan-Origin-Protocol)..."
git -C "/Users/David1/Taohuayuan-world" push origin main || echo "提示: Taohuayuan-world 推送请检查网络或凭证"

echo "[2/3] 正在推送机器人零号官网 (SpaceSQ/ROBOTZERO)..."
git -C "/Users/David1/ROBOTZERO" push origin main || echo "提示: ROBOTZERO 推送请检查网络或凭证"

LAUNCHPAD="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/publish_launchpad.html"
WECHAT_PAGE="/Users/David1/Taohuayuan-world/public/S2-JEPA/channels/wechat_robot0_official_account.html"

echo "[3/3] 正在 Safari 与 Firefox 中打开一键剪贴板发布总控台及高清配图目录..."
open -a "Safari" "$LAUNCHPAD"
open -a "Safari" "$WECHAT_PAGE"
open -a "Firefox" "$LAUNCHPAD"
open "/Users/David1/Taohuayuan-world/public/S2-JEPA"

echo "✅ 全部就绪！请在 Safari 和 Firefox 弹出的总控台点击一键复制按钮并切回编辑器 Cmd+V 发布。"
