# 如何將網站發布到網路 (使用 Netlify)

因為您的專案目前沒有設定 Git 版本控制，最簡單快速的方法是使用 **Netlify Drop** 功能。

## 步驟 1：產生成品 (Build)

我已經幫您執行了打包指令。
這會在您的專案資料夾中產生一個名為 `dist` 的資料夾，裡面就是這整個網站的最終成品。

位置：`/Users/tsai/Desktop/志益小工具/dinner-Health-choice/dist`

## 步驟 2：上傳到 Netlify

1.  開啟瀏覽器，前往 [Netlify Drop](https://app.netlify.com/drop)。
2.  (如果沒有登入，可能需要註冊一個免費帳號)。
3.  打開您的 Finder (檔案總管)，找到 `dinner-Health-choice` 資料夾。
4.  將裡面的 **`dist`** 資料夾直接拖曳到 Netlify 網頁上的虛線框框中。

## 步驟 3：完成！

拖曳上去後，Netlify 會立刻開始部署。
幾秒鐘後，您就會得到一個網址 (例如 `brave-curie-123456.netlify.app`)。
您可以將這個網址分享給朋友，他們就能用手機或電腦看到您的「晚餐選擇器」了！

---
**小提示**：
如果您之後修改了程式碼（例如新增店家），記得要：
1. 在終端機執行 `npm run build`。
2. 再次將新的 `dist` 資料夾拖曳到 Netlify 更新。
