---
'@jmlweb/eslint-config-react': patch
---

Fix the crash on every `.jsx` file. The naming convention used a selector that needs type information, which `.jsx` files do not have. `.jsx` files now use an untyped variant where any variable may be `PascalCase`; `.tsx` files are unchanged.
