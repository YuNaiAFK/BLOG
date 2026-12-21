---
title: One Plus ace3刷入第三方Rom
date: "2025-12-24"
description: "以 PixelOS 為例，記錄一加 Ace 3 刷入第三方 ROM 的 fastboot 刷寫與 recovery sideload 流程。"
tags:
  - 一加Ace3
  - PixelOS
  - 第三方ROM
---

--前言：刷機有風險，救磚最危險 ；耐心刷機最舒適，半途而廢不可取；千千萬萬要備份，資料火葬心滴淚
--重點：必須同步ab分區否則刷完變磚，如何同步參考我上一個帖子

## 一，刷機所需工具

1.[大俠阿木1+Ace3資源站](https://yun.daxiaamu.com/OnePlus_Roms/%E4%B8%80%E5%8A%A0OnePlus%20ACE%203/)

2.[TWRP](https://w2g0p-my.sharepoint.com/:u:/g/personal/shiroko_w2g0p_onmicrosoft_com/IQAOCAsdA0chRZTa0EQ63pHBARQRiZkKUnbXEUBelg59S0A?e=ovC5oW)

3.[柚壇工具箱](https://w2g0p-my.sharepoint.com/:f:/g/personal/shiroko_w2g0p_onmicrosoft_com/IgBctMU_L8vzQb7n01O3yg-aAa2iADWxtFK_OGaz2pymzms?e=uZ8wA1)

4.[Pixel OS](https://pixelos.net/download/aston)

5.[所需的img檔案](https://w2g0p-my.sharepoint.com/:f:/g/personal/shiroko_w2g0p_onmicrosoft_com/IgClX4MATfpoQYkRyTU1h2SYAdbnfekvp-5081W3bh_N-ls?e=POXMdh)

## 二，操作流程

1.重啟手機至bootloader

2.分別刷入boot, init_boot, vendor_boot, dtbo and recovery images

    fastboot flash boot boot.img
    fastboot flash init_boot init_boot.img
    fastboot flash vendor_boot vendor_boot.img
    fastboot flash dtbo dtbo.img
    fastboot flash recovery recovery.img

3.刷入成功後重啟到recovery，在recovery模式中進行sideload（卡刷）

    adb sideload PixelOS*.zip

4.刷完後格式化data分區的資料，然後重啟即可
