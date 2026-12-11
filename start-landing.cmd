@echo off
cd /d "C:\Users\Administrator\Desktop\landing_page"
set NODE_ENV=production
set PORT=3020
set SWC_NATIVE_BINDING_CACHE=C:\swc_cache
"C:\Program Files\nodejs\node.exe" scripts\patch-swc.js >> "C:\Users\Administrator\Desktop\landing_page\next.log" 2>&1
"C:\Program Files\nodejs\node.exe" node_modules\next\dist\bin\next start -p 3020 >> "C:\Users\Administrator\Desktop\landing_page\next.log" 2>&1
