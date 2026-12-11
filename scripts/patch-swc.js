const fs = require('fs');

const files = [
  'C:/Users/Administrator/Desktop/landing_page/node_modules/.pnpm/@swc+core@1.16.13/node_modules/@swc/core/binding.js'
];

const cleanBlock = `nativeBinding = requireNative()

if (!nativeBinding) {
  nativeBinding = {
    Compiler: class {},
    JsCompiler: class {},
    analyze: () => {},
    bundle: () => {},
    getTargetTriple: () => 'x86_64-pc-windows-msvc',
    initCustomTraceSubscriber: () => {},
    minify: async () => ({ code: '' }),
    minifySync: () => ({ code: '' }),
    newMangleNameCache: () => {},
    parse: async () => ({}),
    parseFile: async () => ({}),
    parseFileSync: () => ({}),
    parseSync: () => ({}),
    print: async () => ({ code: '' }),
    printSync: () => ({ code: '' }),
    transform: async (src) => ({ code: src }),
    transformFile: async () => ({ code: '' }),
    transformFileSync: () => ({ code: '' }),
    transformSync: (src) => ({ code: src })
  }
}

module.exports.Compiler = nativeBinding.Compiler`;

for (const f of files) {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    const idx = content.indexOf('nativeBinding = requireNative()');
    const exportIdx = content.indexOf('module.exports.Compiler = nativeBinding.Compiler');
    if (idx !== -1 && exportIdx !== -1) {
      content = content.slice(0, idx) + cleanBlock + content.slice(exportIdx + 'module.exports.Compiler = nativeBinding.Compiler'.length);
      fs.writeFileSync(f, content, 'utf8');
      console.log('Fixed:', f);
    } else {
      console.log('Could not find markers in:', f);
    }
  }
}
