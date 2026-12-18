# Surge Modules

> iOS [Surge](https://nssurge.com/) 模块仓库，提供一系列可直接安装的 `.sgmodule` 模块。

## 什么是 Surge 模块

模块（Module）是 Surge 的扩展包，作为当前配置的「补丁」叠加生效——**无需修改你现有的配置文件**，随时启用或关闭。模块中的设置优先级高于主配置。

本仓库的模块仅使用 Surge 内部策略（`DIRECT` / `REJECT` / `REJECT-TINYGIF`），不需要 MITM 证书，可放心使用。

## 模块列表

| 模块 | 说明 | 安装链接 |
|------|------|----------|
| 广告过滤 | 拦截常见广告与统计域名 | [adblock.sgmodule](modules/adblock.sgmodule) |
| 隐私保护 | 阻止常见追踪与分析域名 | [privacy.sgmodule](modules/privacy.sgmodule) |
| URL 重写示例 | 演示 URL Rewrite + MITM 的用法 | [url-rewrite-demo.sgmodule](modules/url-rewrite-demo.sgmodule) |

## 安装方法

1. 复制上方对应模块的 **Raw** 链接，格式如下：

   ```
   https://raw.githubusercontent.com/Shui78/surge-modules/main/modules/adblock.sgmodule
   ```

2. 打开 Surge → **模块** 页面 → **安装新模块**
3. 粘贴链接并确认
4. 打开模块左侧开关即可启用（开关状态仅保存在本机，不会跨设备同步）

> 提示：点击仓库文件页的 **Raw** 按钮即可获得 raw 链接。设置自动更新后，模块会随仓库更新。

## 编写模块

模块语法与 Surge 配置文件基本相同，但每个段都是「追加」到现有配置之上：

```ini
#!name=模块名称
#!desc=模块描述
#!system=ios

[Rule]
DOMAIN-SUFFIX,example.com,REJECT

[MITM]
hostname = %APPEND% api.example.com
```

- **元数据**：`#!name`、`#!desc` 必填；`#!system=ios` 可限定平台（可选值 `ios` / `mac`）
- **可覆盖段**：`General`、`MITM`（支持 `%APPEND%` / `%INSERT%`）
- **可追加段**：`Rule`、`Script`、`URL Rewrite`、`Header Rewrite`、`Host`（新行插入顶部）
- **规则策略**：模块中的规则只能使用 `DIRECT`、`REJECT`、`REJECT-TINYGIF`

完整语法请参考 [Surge 官方手册](https://manual.nssurge.com/profile/module.html)。

## 安全提示

> 模块可以包含 MITM 与脚本，理论上能读取并修改你的部分 HTTPS 流量。**只安装你信任的来源**，安装前建议先打开链接查看内容。

## 贡献

欢迎提交新的模块或改进现有规则，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

[MIT](LICENSE) © Shui78
