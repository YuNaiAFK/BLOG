---
title: 聯想拯救者Y700二代刷機經驗分享
date: "2024-07-30"
description: "聯想拯救者 Y700 二代解鎖 Bootloader、用 Magisk 修補 boot 映像並刷入 GSI 的折騰記錄。"
tags:
  - 聯想拯救者Y700
  - Root
  - Magisk
  - GSI
---

前言：請記得刷機之前備份資料，以及下載原廠包的boot.img，防止root後變磚

所需的工具：

    [搞機助手](https://lsdy.top/gjzs)

    [boot.img檔案](https://www.123pan.com/s/06IeVv-q8MZ3.html)

    [magisk](https://magiskmanager.com/)

    [GSI檔案的選擇](https://github.com/phhusson/treble_experimentations/wiki/Generic-System-Image-%28GSI%29-list)

    [fastboot工具（直鏈）](https://dl.google.com/android/repository/platform-tools-latest-windows.zip)
    
    [vb檔案與svb檔案](https://sourceforge.net/projects/yurical-android/files/asphalt/aospa/)

注意：所有指令需要在fastboot工具內輸入，可以在搞機助手上操控裝置重啟到系統或者重啟到fastboot模式，且接入裝置的type-c USB3.0口

解鎖bootloader：

    1.首先是在開發者選項中開啟oem解鎖，開啟USB除錯

    2.然後將手機重啟至fastboot模式

    3.在電腦上開啟fastboot工具，然後輸入fastboot oem unlock

    4.音量鍵選擇第二個選項UNLOCK THE BOOTLOADER

這樣就將bootloader解鎖了

root需要將對應系統的boot.img下載下來（上面有網站，請檢視你的系統版本對應的boot下載）

    1.使用magisk進行修補（修補好後記得複製到電腦上）

    2.重啟至fastboot模式
    
    3.在電腦上輸入fastboot flash boot （你的修補好的boot檔案路徑） 就刷入進去了
    
以上就成功地將系統進行root，接下來講如何刷入第三方gsi

    1.下載一個官方包

    2.官方包解壓得到vb和svb，然後裝置進入fastboot模式

    3.fastboot --disable-verity --disable-verification flash vbmeta 你的vbmeta.img

    4.fastboot --disable-verity --disable-verification flash vbmeta_system 你的vbmeta_system.img

    5.格式化userdata fastboot erase userdata

    6.在gsi對應的網址中下載你想要刷的系統（需要解壓）

    7.輸入fastboot flash system （你的系統檔案路徑） 即可（需要等待一段時間）

    8.重啟系統，輸入fastboot reboot

這樣就成功地將手上的聯想y700二代刷成你所想要的系統，順便root了
