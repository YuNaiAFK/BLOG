---
title: 联想拯救者Y700 2023 TWRP[搬运]
date: "2024-12-08"
description: "联想拯救者 Y700 2023（TB320FC）的 TWRP Recovery 搬运，以及在 fastboot 下刷入的方法。"
tags:
  - 联想拯救者Y700
  - TWRP
---

来自于Github上的twrp：https://github.com/polygraphene/android_device_lenovo_TB320FC?tab=readme-ov-file

![img](https://image.kungal.com/topic/user_758/%E5%B0%8F%E6%98%95-1733642132994.webp)

刷入方法是(前提是解锁bootloder)：

    1.将设备重启至fastboot
    
    2.连接电脑
    
    3.打开adb&fastboot工具
    
    4.输入fastboot flash recovery (文件地址)
    
这样就可以刷入了
    
以下是实机运行图

![img](https://image.kungal.com/topic/user_758/%E5%B0%8F%E6%98%95-1733641933037.webp)
