---
title: 聯想拯救者Y700 2023 TWRP[搬運]
date: "2024-12-08"
description: "聯想拯救者 Y700 2023（TB320FC）的 TWRP Recovery 搬運，以及在 fastboot 下刷入的方法。"
tags:
  - 聯想拯救者Y700
  - TWRP
---

來自於Github上的twrp：https://github.com/polygraphene/android_device_lenovo_TB320FC?tab=readme-ov-file

![img](https://image.kungal.com/topic/user_758/%E5%B0%8F%E6%98%95-1733642132994.webp)

刷入方法是(前提是解鎖bootloder)：

    1.將裝置重啟至fastboot
    
    2.連線電腦
    
    3.開啟adb&fastboot工具
    
    4.輸入fastboot flash recovery (檔案路徑)
    
這樣就可以刷入了
    
以下是實機執行圖

![img](https://image.kungal.com/topic/user_758/%E5%B0%8F%E6%98%95-1733641933037.webp)
