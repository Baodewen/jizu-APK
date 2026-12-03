// 把 resources/android/res 下的启动图标覆盖到 Capacitor 生成的 Android 工程
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const from = path.join(root, 'resources', 'android', 'res');
const to = path.join(root, 'android', 'app', 'src', 'main', 'res');

if (!fs.existsSync(to)) {
  console.error('android 工程不存在，请先运行 npx cap add android');
  process.exit(1);
}
let n = 0;
for (const dir of fs.readdirSync(from)) {
  for (const file of fs.readdirSync(path.join(from, dir))) {
    fs.mkdirSync(path.join(to, dir), { recursive: true });
    fs.copyFileSync(path.join(from, dir, file), path.join(to, dir, file));
    n += 1;
  }
}
console.log(`已覆盖 ${n} 个图标文件`);
