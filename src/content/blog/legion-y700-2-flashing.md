---
title: 联想拯救者Y700二代刷机经验分享
date: "2024-07-30"
description: "联想拯救者 Y700 二代解锁 Bootloader、用 Magisk 修补 boot 镜像并刷入 GSI 的折腾记录。"
tags:
  - 联想拯救者Y700
  - Root
  - Magisk
  - GSI
---

前言：请记得刷机之前备份数据，以及下载原厂包的boot.img，防止root后变砖

所需的工具：

    [搞机助手](https://lsdy.top/gjzs)

    [boot.img文件](https://www.123pan.com/s/06IeVv-q8MZ3.html)

    [magisk](https://magiskmanager.com/)

    [GSI文件的选择](https://github.com/phhusson/treble_experimentations/wiki/Generic-System-Image-%28GSI%29-list)

    [fastboot工具（直链）](https://dl.google.com/android/repository/platform-tools-latest-windows.zip)
    
    [vb文件与svb文件](https://sourceforge.net/projects/yurical-android/files/asphalt/aospa/)

注意：所有指令需要在fastboot工具内输入，可以在搞机助手上操控设备重启到系统或者重启到fastboot模式，且接入设备的type-c USB3.0口

解锁bootloader：

    1.首先是在开发者选项中打开oem解锁，打开USB调试

    2.然后将手机重启至fastboot模式

    3.在电脑上打开fastboot工具，然后输入fastboot oem unlock

    4.音量键选择第二个选项UNLOCK THE BOOTLOADER

这样就将bootloader解锁了

root需要将对应系统的boot.img下载下来（上面有网站，请查看你的系统版本对应的boot下载）

    1.使用magisk进行修补（修补好后记得复制到电脑上）

    2.重启至fastboot模式
    
    3.在电脑上输入fastboot flash boot （你的修补好的boot文件地址） 就刷入进去了
    
以上就成功地将系统进行root，接下来讲如何刷入第三方gsi

    1.下载一个官方包

    2.官方包解压得到vb和svb，然后设备进入fastboot模式

    3.fastboot --disable-verity --disable-verification flash vbmeta 你的vbmeta.img

    4.fastboot --disable-verity --disable-verification flash vbmeta_system 你的vbmeta_system.img

    5.格式化userdata fastboot erase userdata

    6.在gsi对应的网址中下载你想要刷的系统（需要解压）

    7.输入fastboot flash system （你的系统文件地址） 即可（需要等待一段时间）

    8.重启系统，输入fastboot reboot

这样就成功地将手上的联想y700二代刷成你所想要的系统，顺便root了
