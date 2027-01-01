# 无聊猿补铸通道（468 个空号）

`index.html` + `traits.js` + `img/<编号>.jpg`（原 656 张，现存 468 张有效），纯静态，不用服务器。

## 为什么能补铸

焦耳链原版无聊猿 `0x6753a24b107Bc92af00a1F9995A6A6fbA6b12B73` 的 `mint(uint256 tokenId, string image)`
到现在还是 public、非 onlyOwner、没关开关。9532 已铸，468 空缺（2027-01-01 重扫），缺的号谁都可以补。
合约没有「已 mint 总量上限」限制，唯一硬约束是 `tokenId <= 9999` 且该号未被铸。

## 一笔 mint 到底做了什么

1. `WJ.approve(无聊猿合约, >= 30e18)` —— 授权对象是**合约**，不是收款钱包
2. `mint(id, base64图)` —— 合约内部 `transferFrom(msg.sender → 0xc605e8…c39dd)` 划走 30 WJ，
   然后把 `image` 字符串写进 storage，给你 ERC721 #id
3. gas：图 12KB base64 时 `estimateGas` ≈ 9.2M，实际 gasLimit 给 10–11M

`image` 必须非空（空 → revert `image error`），上界没摸到（30000 字符仍通过）。
`tokenURI` 里 image 前缀写的是 `image/png`，但真实数据是 JPEG —— 既有 quirk，别管。

## 页面做了什么

- 468 个空号硬编码（截至 block 8900203 的链上事实），进页面后只扫 `Transfer(0x0, …)` 新日志
  来剔除已被补掉的号 —— 一次 `getLogs` ~0.7s，比逐号 `ownerOf` 快很多
- 编号墙点一下 → 展示**这一号原本那张无聊猿原图**（250×250 JPEG）
  + 该号的属性标签（Fur / Background / Clothes / Eyes / Mouth / Hat / Earring）
- 铸造时 `fetch('img/<id>.jpg')` 读成 base64（约 9–16KB）塞进 `mint()` 第二个参数
- 状态栏实时比 `WJ.balanceOf` / `WJ.allowance`，按钮在
  `授权并铸造 30 WJ` / `铸造 30 WJ` 之间自动切
- 没装小狐狸的会引导 `wallet_addEthereumChain`（chainId 0xe52 / 3666）

## 线上地址（已部署）

https://loulanfisherman.github.io/joule-ape-mint/

仓库：`LouLanFisherman/joule-ape-mint`（GitHub Pages，main / 根目录，仓库里有 `.nojekyll`）。
ethers 已自托管到 `vendor/ethers.umd.min.js`（6.18，526KB），页面不再依赖 CDN。
要换自有域名：仓库根放 `CNAME` 写域名 + DNS 加 CNAME 指 `loulanfisherman.github.io`。

## 本地预览

```bash
cd ~/.openclaw/workspace/JouleApe/mint && python3 -m http.server 8909
# http://127.0.0.1:8909/index.html
```

## 上线

Cloudflare Pages / Vercel 拖这个文件夹即可，绑自有域名（建议 `mint.<域名>`）。
`CFG.rpc` 用 `https://rpc.jnsdao.com:8503`，人多再自建节点。
ethers 已下载到 `vendor/ethers.umd.min.js`（6.18，526KB），离线也能跑。

## 图片来源

468 张有效 `img/<id>.jpg` 是从以太坊主网 BAYC 合约（`0xbc4ca0eda7647a8ab7c2061c2e118a18a936f13d`）
的 `tokenURI(id)` → IPFS 元数据 → `image` 取下的官方原图（631×631 PNG），
缩到 250×250 后按 JPEG q78 重编码（与链上既存 9,344 张同样的 250×250 JPEG 规格，base64 9–16KB）。
属性表 `traits.js` 同样来自元数据，用于页面展示。

## 已知

- 一次只能铸一枚；批量铸造没做
- 页面不检查 `mint` 是否被 owner 加了开关 —— 目前链上没有这个开关
