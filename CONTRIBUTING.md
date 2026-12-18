# 贡献指南

感谢你为 Surge Modules 贡献模块！

## 提交新模块

1. 在 `modules/` 目录下新建 `.sgmodule` 文件，命名使用小写字母与连字符（如 `my-module.sgmodule`）
2. 文件开头必须包含 `#!name` 与 `#!desc` 元数据；如仅适用于 iOS，加上 `#!system=ios`
3. 规则只能使用内部策略：`DIRECT`、`REJECT`、`REJECT-TINYGIF`
4. 在 `README.md` 的模块列表中添加一行说明
5. 提交 Pull Request，并简要说明模块的用途与测试情况

## 模块编写规范

- 使用 `#` 添加注释，说明规则的用途
- 规则按域名后缀归类，保持可读
- 涉及 MITM / 脚本的模块务必在描述中注明，提醒用户开启 MITM 证书

## 测试

请在真机 Surge（iOS 5.10+）中安装并验证模块可正常启用，再提交 PR。

完整语法请参考 [Surge 官方手册](https://manual.nssurge.com/profile/module.html)。
